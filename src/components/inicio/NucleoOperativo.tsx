import { GepiMark } from '../comoTrabajamos/GepiMark'

const entradas = [
  { nombre: 'Planillas', y: 57, conexion: 'M70 57H88L105 82', icono: 'M13 15H47V39H13ZM13 23H47M13 31H47M24 15V39M36 15V39' },
  { nombre: 'Datos', y: 125, conexion: 'M70 125H105', icono: 'M15 18C15 11 45 11 45 18V38C45 45 15 45 15 38ZM15 18C15 25 45 25 45 18M15 28C15 35 45 35 45 28' },
  { nombre: 'Mensajes', y: 193, conexion: 'M70 193H88L105 168', icono: 'M10 16H50V37H29L20 44V37H10ZM17 23H43M17 29H35' },
]

const salida = 'M255 125H292'

/** Núcleo de integración con el isotipo GEPI del kit original. */
export default function NucleoOperativo() {
  return (
    <figure className="nucleo-operativo">
      <figcaption>La pieza que conecta todo</figcaption>
      <svg className="nucleo-diagrama" viewBox="0 0 360 240" role="img" aria-labelledby="nucleo-titulo nucleo-descripcion">
        <title id="nucleo-titulo">Núcleo de integración GEPI</title>
        <desc id="nucleo-descripcion">Planillas, datos y mensajes llegan al núcleo GEPI y se conectan en un sistema integrado.</desc>
        <defs>
          <linearGradient id="nucleo-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3f2dd" />
            <stop offset=".46" stopColor="#b6bdb3" />
            <stop offset=".64" stopColor="#e6e8d9" />
            <stop offset="1" stopColor="#899487" />
          </linearGradient>
        </defs>

        <rect x="105" y="29" width="150" height="192" rx="3" className="nucleo-marco" />
        <path d="M105 43V29H119M241 29H255V43M105 207V221H119M241 221H255V207" className="nucleo-esquinas" />
        <path d="M113 38H247V212H113Z" className="nucleo-borde-interior" />

        {entradas.map(({ nombre, y, icono, conexion }, i) => (
          <g key={nombre}>
            <text className="nucleo-etiqueta" x="37.5" y={y - 31}>{nombre}</text>
            <rect className="nucleo-terminal" x="5" y={y - 20} width="65" height="40" rx="2" />
            <path className="nucleo-icono" d={icono} transform={`translate(5 ${y - 27})`} />
            <path className="nucleo-conexion" d={conexion} />
            <path className={`nucleo-senal nucleo-senal-${i + 1}`} d={conexion} pathLength="100" />
            <circle className="nucleo-puerto" cx="70" cy={y} r="2.8" />
            <circle className="nucleo-puerto" cx="105" cy={[82, 125, 168][i]} r="2.8" />
          </g>
        ))}

        <svg x="110" y="49" width="140" height="140" viewBox="0 0 256 256">
          <GepiMark className="nucleo-isotipo" />
        </svg>
        <text className="nucleo-nombre" x="180" y="202">NÚCLEO GEPI</text>

        <path className="nucleo-conexion nucleo-conexion-salida" d={salida} />
        <path className="nucleo-senal nucleo-senal-salida" d={salida} pathLength="100" />
        <circle className="nucleo-puerto" cx="255" cy="125" r="3" />
        <circle className="nucleo-puerto" cx="277" cy="125" r="2.4" />

        <text className="nucleo-etiqueta" x="322.5" y="77">Sistema</text>
        <rect className="nucleo-terminal nucleo-terminal-salida" x="292" y="86" width="65" height="76" rx="3" />
        <g className="nucleo-icono">
          <path d="M302 99H347V115H302ZM302 117H347V133H302ZM302 135H347V151H302Z" />
          <path d="M309 107H330M309 125H330M309 143H330" />
        </g>
        <g className="nucleo-puerto">
          <circle cx="339" cy="107" r="2" />
          <circle cx="339" cy="125" r="2" />
          <circle cx="339" cy="143" r="2" />
        </g>
        <text className="nucleo-etiqueta" x="322.5" y="178">integrado</text>
      </svg>
    </figure>
  )
}
