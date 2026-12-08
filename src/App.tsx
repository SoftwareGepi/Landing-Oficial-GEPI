import { useEffect } from 'react'
import Navbar from './components/Navbar'
import SeccionInicio from './components/inicio/SeccionInicio'
import { ProblemSection } from './components/SeccionProblema'
import { ServicesSection } from './components/SeccionServicios'
import SeccionComoTrabajamos from './components/SeccionComoTrabajamos'
import SeccionProyectos from './components/SeccionProyectos'
import SeccionPrecios from './components/SeccionPrecios'
import SeccionEquipo from './components/SeccionEquipo'
import SeccionContacto from './components/SeccionContacto'
import PiePagina from './components/PiePagina'
import { useRevelar } from './proceso/hooks'

export default function App() {
  useRevelar()
  // El navegador busca el #ancla antes de que React dibuje: saltar cuando las secciones ya existen.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <SeccionInicio />
        <ProblemSection />
        <ServicesSection />
        <SeccionComoTrabajamos />
        <SeccionProyectos />
        <SeccionPrecios />
        <SeccionEquipo />
        <SeccionContacto />
      </main>
      <PiePagina />
    </>
  )
}
