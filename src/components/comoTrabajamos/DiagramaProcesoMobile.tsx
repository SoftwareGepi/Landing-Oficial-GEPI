export function DiagramaProcesoMobile({ indice }: { indice: number }) {
  return (
    <svg className="proceso-mobile-diagrama" viewBox="0 0 200 120" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {indice === 0 && (
        <g>
          <path d="M54 53h26m40 0h26" opacity=".58" />
          <rect x="14" y="37" width="40" height="32" rx="4" />
          <rect x="80" y="34" width="40" height="38" rx="4" />
          <rect x="146" y="37" width="40" height="32" rx="4" />
          <circle cx="34" cy="53" r="7" />
          <path className="proceso-diagrama-acento" d="M34 50v3m0 3v.1M94 49l10 5-10 5z" />
          <path d="M85 42h30m39 3h24v12h-12l-6 5v-5h-6zm5 5h14m-14 3h9" />
          <path d="M34 69v17h132V69M100 72v14" opacity=".38" />
          <path className="proceso-diagrama-pulso" pathLength="1" d="M34 69v17h132V69" />
        </g>
      )}
      {indice === 1 && (
        <g>
          <path d="M34 17h68l14 14v72H34zm68 0v14h14" />
          <path d="M46 32h36m-36 38h55m-55 9h42m-42 10h49" opacity=".55" />
          <path d="M46 48h8v8h-8zm16 4h38M116 57h18" />
          <path d="M134 39h38v29l-19 13-19-13z" />
          <path className="proceso-diagrama-trazo" pathLength="1" d="m144 57 6 6 12-13" />
          <path className="proceso-diagrama-trazo" pathLength="1" d="m47 52 2 2 4-5" />
        </g>
      )}
      {indice === 2 && (
        <g>
          <path d="M16 70h168M34 70V54m44 16V54m44 16V54m44 16V54M34 76v8m44-8v8m44-8v8m44-8v8" opacity=".46" />
          <path className="proceso-diagrama-trazo" pathLength="1" d="M34 70h132" />
          {[0, 1, 2, 3].map((i) => {
            const x = 34 + i * 44
            return (
              <g key={i}>
                <rect x={x - 15} y="28" width="30" height="26" rx="3" />
                <g className="proceso-diagrama-estado">
                  <path d={`m${x - 6} 41 4 4 8-8`} />
                  <circle cx={x} cy="70" r="2.5" fill="currentColor" />
                </g>
                <path d={`M${x - 9} 92h18`} opacity=".46" />
              </g>
            )
          })}
        </g>
      )}
      {indice === 3 && (
        <g>
          <path d="M30 91v10h44m22-43h25" opacity=".42" />
          {[0, 1, 2].map((i) => {
            const y = 21 + i * 27
            return (
              <g key={i}>
                <rect x="20" y={y} width="76" height="22" rx="4" />
                <path d={`M43 ${y + 11}h32m6-3v6`} opacity=".52" />
                <circle cx="31" cy={y + 11} r="2.25" fill="currentColor" className="proceso-diagrama-luz" />
              </g>
            )
          })}
          <path d="M150 51h32v8h-7v7h-7v-7h-18a15 15 0 1 1 0-8Z" />
          <path className="proceso-diagrama-trazo proceso-diagrama-llave" pathLength="1"
            d="M150 51h32v8h-7v7h-7v-7h-18a15 15 0 1 1 0-8Z" />
          <circle cx="137" cy="55" r="4" />
        </g>
      )}
    </svg>
  )
}
