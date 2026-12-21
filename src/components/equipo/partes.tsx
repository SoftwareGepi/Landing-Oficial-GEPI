import { Sello } from '../Logo'

export type Enlace = {
  nombre: string
  href: string
}

export type Fundador = {
  numero: string
  nombre: string | null
  rol: string
  /** Fase del ciclo de vida que el fundador posee */
  fase: string
  resumen: string
  stack: string[]
  formacion: string
  foto: string
  encuadre: string
  enlaces?: Enlace[]
}

export const FUNDADORES: Fundador[] = [
  {
    numero: '01',
    nombre: 'Juan Manuel Torres',
    rol: 'Soluciones Web, Procesos & Producto Digital',
    fase: 'Plataformas web, backend y flujos automatizados',
    resumen: 'Transformo requerimientos comerciales en plataformas web completas y flujos automatizados, cuidando desde la lógica del backend hasta la interfaz final.',
    stack: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'MySQL',
      'Prisma',
      'Supabase',
      'n8n',
      'Docker',
      'Git',
      'REST APIs',
    ],
    formacion: 'Estudiante avanzado de Ingeniería en Sistemas de Información · UNViMe',
    foto: '/equipo/juan-torres.jpg',
    encuadre: '50% top',
    enlaces: [
      { nombre: 'LinkedIn', href: 'https://www.linkedin.com/in/juan-manuel-torres-a46a28296' },
      { nombre: 'GitHub', href: 'https://github.com/juantwm' },
      { nombre: 'Instagram', href: 'https://www.instagram.com/juanma__torres/' },
    ],
  },
  {
    numero: '02',
    nombre: 'Benjamin Manonni',
    rol: 'Desarrollo Full Stack, UX y software para operaciones',
    fase: 'Aplicaciones web, móviles y de escritorio',
    resumen: 'Desarrollo aplicaciones móviles, tableros operativos y cartelería digital. Me interesa cómo se fabrica y cómo usar los datos de planta para mejorar el trabajo diario. Complemento ese enfoque con formación en arquitectura cloud e infraestructura.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'SQLite', 'Git', 'Cloud e infraestructura'],
    formacion: 'Estudiante de Ingeniería en Sistemas de Información · UNViMe',
    foto: '/equipo/benjamin-manonni.webp',
    encuadre: '50% 26%',
    enlaces: [
      { nombre: 'LinkedIn', href: 'https://www.linkedin.com/in/benjam%C3%ADn-manonni-277913316/' },
      { nombre: 'GitHub', href: 'https://github.com/benjamanonni' },
      { nombre: 'Instagram', href: 'https://www.instagram.com/benjamanonni?gwpx=MTNuMHFoZmU0bzNpbw%3D%3D&utm_source=qr' },
    ],
  },
  {
    numero: '03',
    nombre: 'Marco Barzola',
    rol: 'Sistemas Nativos, Cloud & System Design',
    fase: 'Escritorio nativo e interfaz web',
    resumen: 'Diseño arquitecturas y sistemas que operan con bajo consumo, alta disponibilidad y respaldo cloud para procesos críticos sin frenar la operación.',
    stack: [
      'Rust',
      'Tauri',
      'System Design',
      'Cloud',
      'Docker',
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Prisma',
      'n8n',
    ],
    formacion: 'Estudiante avanzado de Ingeniería en Sistemas de Información · UNViMe',
    foto: '/equipo/prueba3.webp',
    encuadre: '50% top',
    enlaces: [
      { nombre: 'Portafolio', href: 'https://mi-portafolio-omega-ashy.vercel.app/' },
      { nombre: 'LinkedIn', href: 'https://www.linkedin.com/in/marco-nicolás-barzola-789a8a341' },
      { nombre: 'GitHub', href: 'https://github.com/MarcoBarzola22' },
      { nombre: 'Instagram', href: 'https://www.instagram.com/barzola_nicolasm/' },
    ],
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
      <h2 id={id} className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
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
 * Retrato B/N. Con `src` muestra la foto; sin ella, el marcador.
 * Las fotos de /equipo son de prueba. Cargar el nombre completo, la ruta y
 * el punto de encuadre de cada foto definitiva en FUNDADORES.
 */
export function Retrato({ etiqueta, src, encuadre, color = false, className = '' }: { etiqueta: string; src?: string; encuadre: string; color?: boolean; className?: string }) {
  if (src) {
    return (
      // En color se suaviza apenas la saturación para mantener cohesión sin apagar las fotos
      <div role="img" aria-label={etiqueta} className={`relative flex items-center justify-center overflow-hidden [container-type:size] transition-[filter] duration-500 ${color ? 'bg-papel saturate-[.9] contrast-[1.02]' : 'bg-tablero grayscale min-[1250px]:items-start'} ${className}`}>
        {/* Limita el recorte en paneles muy altos o anchos sin deformar el retrato. */}
        <img src={src} alt="" loading="lazy" style={{ objectPosition: encuadre }} className={`h-[min(100%,130cqw)] w-[min(100%,128cqh)] object-cover ${color ? '' : 'lg:[mask-image:linear-gradient(#000_80%,transparent)]'}`} />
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

export function Enlaces({ enlaces = ENLACES, className = '' }: { enlaces?: Enlace[]; className?: string }) {
  if (enlaces.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-x-4 ${className}`}>
      {enlaces.map((e) => (
        <li key={e.nombre}>
          <a href={e.href} target="_blank" rel="noopener noreferrer" className="group/e inline-flex min-h-9 items-center gap-1 font-mono text-xs underline decoration-current/25 underline-offset-4 transition-colors hover:decoration-current">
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
        <li key={t} className="rounded-md border border-tinta/15 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-tinta-suave">
          {t}
        </li>
      ))}
    </ul>
  )
}
