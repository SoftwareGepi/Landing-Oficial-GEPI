import { Flecha } from './comoTrabajamos/partes'
import { Sello } from './Logo'

// PENDIENTE: poner acá el enlace real, p. ej. 'https://wa.me/549XXXXXXXXXX' o 'mailto:hola@dominio.com'.
const CANAL: string | null = null

export default function SeccionContacto() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Sello texto="Próximo paso" />
          <h2 id="contacto-titulo" className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
            Hablemos de tu proyecto.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-tinta-suave text-pretty">
            Conocemos tu necesidad, evaluamos el alcance y definimos una propuesta adaptada a tu empresa. La primera reunión es sin cargo.
          </p>
        </div>

        {CANAL ? (
          <a href={CANAL} className="group inline-flex items-center gap-3 self-start rounded-full bg-tinta py-3.5 pl-6 pr-5 font-medium text-papel transition-colors hover:bg-tinta/85">
            Coordinar una reunión
            <Flecha className="size-4 transition-transform duration-300 ease-salida group-hover:translate-x-1" />
          </a>
        ) : (
          // Recordatorio visible a propósito, pedido por el equipo
          <p role="note" className="max-w-[44ch] rounded-2xl border-2 border-dashed border-senal-oscura bg-senal/20 p-6">
            <strong className="block font-mono text-xs uppercase">⚠ Pendiente antes de publicar</strong>
            <span className="mt-2 block">Falta definir el canal de contacto (WhatsApp o correo). Se configura en SeccionContacto.tsx.</span>
          </p>
        )}
      </div>
    </section>
  )
}
