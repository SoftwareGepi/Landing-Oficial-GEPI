import { Sello } from '../Logo'

export type Fundador = {
  numero: string
  rol: string
  /** Fase del ciclo de vida que el fundador posee */
  fase: string
  resumen: string
  stack: string[]
  formacion: string
  foto: string
}

export const FOTO_GRUPAL = ['/equipo/f01.jpg', '/equipo/f02.jpg', '/equipo/f03.jpg']

export const FUNDADORES: Fundador[] = [
  {
    numero: '01',
    rol: 'Arquitectura de Datos & Backend',
    fase: 'Modelado, API y lógica de negocio',
    resumen: 'Diseño de bases de datos relacionales, APIs de alta concurrencia y la lógica crítica de negocio.',
    stack: ['Python', 'FastAPI', 'PostgreSQL'],
    formacion: 'Ing. en Sistemas de Información · UNViMe',
    foto: '/equipo/f01.jpg',
  },
  {
    numero: '02',
    rol: 'Infraestructura, Cloud & Automatización',
    fase: 'Automatización, despliegue y seguridad',
    resumen: 'Orquestación de procesos, despliegue en servidores propios, seguridad e integraciones B2B.',
    stack: ['n8n self-hosted', 'Servidores propios', 'Integraciones B2B'],
    formacion: 'Ing. en Sistemas de Información · UNViMe',
    foto: '/equipo/f02.jpg',
  },
  {
    numero: '03',
    rol: 'Sistemas Nativos & Interfaces',
    fase: 'Escritorio nativo e interfaz web',
    resumen: 'Software de escritorio ultraliviano y plataformas web de alto rendimiento.',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript'],
    formacion: 'Ing. en Sistemas de Información · UNViMe',
    foto: '/equipo/f03.jpg',
  },
]

// shortcut: URLs de ejemplo iguales para los tres; reemplazar por los reales de cada fundador.
export const ENLACES = [
  { nombre: 'Portafolio', href: 'https://example.com' },
  { nombre: 'GitHub', href: 'https://github.com' },
  { nombre: 'LinkedIn', href: 'https://www.linkedin.com' },
  { nombre: 'Instagram', href: 'https://www.instagram.com' },
]

export function EncabezadoEquipo({ id }: { id: string }) {
  return (
    <header>
      <Sello texto="Equipo" />
      <h2 id={id} className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
        Nuestro equipo
      </h2>
      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-tinta-suave text-pretty">
        Tres ingenieros en Sistemas de Información de la UNViMe, en Villa Mercedes. Cada uno es responsable de una parte del ciclo de vida del software y
        trabaja directamente con el cliente.
      </p>
    </header>
  )
}

/**
 * Retrato B/N. Con `src` (o `fotos` para el grupal) muestra la foto; sin ella, el marcador.
 * shortcut: las fotos de /equipo son de prueba (pravatar.cc); reemplazar por las reales con el mismo nombre.
 */
export function Retrato({ etiqueta, src, fotos, color = false, posicion = '50% 30%', className = '' }: { etiqueta: string; src?: string; fotos?: string[]; color?: boolean; posicion?: string; className?: string }) {
  const imgs = fotos ?? (src ? [src] : [])
  if (imgs.length) {
    return (
      // En color se baja un poco la saturación para que fotos de distinto origen se vean como una misma sesión
      <div role="img" aria-label={etiqueta} className={`relative flex overflow-hidden bg-tablero transition-[filter] duration-500 ${color ? 'saturate-[.55] contrast-[1.04]' : 'grayscale'} ${className}`}>
        {imgs.map((s) => (
          <img key={s} src={s} alt="" loading="lazy" style={{ objectPosition: posicion }} className="h-full min-w-0 flex-1 object-cover" />
        ))}
      </div>
    )
  }
  return (
    <div role="img" aria-label={`Espacio reservado: ${etiqueta}`} className={`tablero-grilla relative overflow-hidden text-white grayscale ${className}`}>
      <span aria-hidden="true" className="absolute left-3 top-3 size-3 border-l border-t border-white/40" />
      <span aria-hidden="true" className="absolute right-3 top-3 size-3 border-r border-t border-white/40" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 size-3 border-b border-l border-white/40" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 size-3 border-b border-r border-white/40" />
      <span className="absolute inset-0 grid place-items-center p-6 text-center font-mono text-[11px] leading-relaxed text-white/55">[{etiqueta}]</span>
    </div>
  )
}

export function Enlaces({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 ${className}`}>
      {ENLACES.map((e) => (
        <li key={e.nombre}>
          <a href={e.href} target="_blank" rel="noopener noreferrer" className="group/e inline-flex items-center gap-1 font-mono text-xs underline decoration-current/25 underline-offset-4 transition-colors hover:decoration-current">
            {e.nombre}
            <span aria-hidden="true" className="transition-transform duration-300 ease-salida group-hover/e:-translate-y-px group-hover/e:translate-x-px">↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Etiquetas({ tags, className = '' }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((t) => (
        <li key={t} className="rounded-md border border-current/20 px-2 py-0.5 font-mono text-[11px] text-current/70">
          {t}
        </li>
      ))}
    </ul>
  )
}
