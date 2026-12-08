import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ProblemSection } from './sections/problem';
import { ServicesSection } from './sections/services';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    const stopLenis = () => {
      if (onTick) {
        gsap.ticker.remove(onTick);
        onTick = null;
      }

      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const startLenis = () => {
      if (lenis) {
        return;
      }

      lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    };

    const syncMotionPreference = (prefersReducedMotion: boolean) => {
      if (prefersReducedMotion) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    syncMotionPreference(motionQuery.matches);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      syncMotionPreference(event.matches);
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      stopLenis();
    };
  }, []);

  return (
    <main className="min-h-screen bg-paper text-ink-primary">
      <ProblemSection />
      <ServicesSection />
    </main>
  );
}
