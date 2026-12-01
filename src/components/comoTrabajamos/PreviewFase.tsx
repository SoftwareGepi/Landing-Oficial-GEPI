/**
 * Line-drawn schematic per phase, shown inside the canvas nodes.
 * Uses currentColor so the parent decides brightness (dim vs active).
 */
export function PreviewFase({ indice, activa, className }: { indice: number; activa: boolean; className?: string }) {
  const t = 'transition-all duration-700 ease-salida'
  return (
    <svg viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {indice === 0 && (
        // Current process map, one step marked as the bottleneck
        <g>
          <rect x="14" y="44" width="40" height="30" rx="4" />
          <rect x="80" y="44" width="40" height="30" rx="4" strokeDasharray={activa ? '0' : '3 4'} className={t} />
          <rect x="146" y="44" width="40" height="30" rx="4" />
          <path d="M54 59h26M120 59h26" />
          <circle cx="100" cy="59" r={activa ? 7 : 4} className={t} />
          <path d="M100 55v4M100 62v.5" strokeWidth="1.6" opacity={activa ? 1 : 0} className={t} />
          <path d="M24 92h28M24 100h18M90 92h28M156 92h22" opacity=".5" />
          <path d="M24 26h52" opacity=".5" />
        </g>
      )}
      {indice === 1 && (
        // Quick prototype + closed budget
        <g>
          <rect x="16" y="16" width="112" height="88" rx="5" />
          <path d="M16 30h112" />
          <circle cx="24" cy="23" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="31" cy="23" r="1.6" fill="currentColor" stroke="none" />
          <rect x="24" y="38" width="28" height="58" rx="3" opacity=".5" />
          <path d="M60 42h56M60 52h40" />
          <rect x="60" y="62" width={activa ? 56 : 30} height="26" rx="3" className={t} />
          <path d="M144 34h40v34l-20 14-20-14z" />
          <path d="M156 52l6 6 11-12" className={t} opacity={activa ? 1 : 0.35} />
          <path d="M148 96h36" opacity=".5" />
        </g>
      )}
      {indice === 2 && (
        // Two-week cycles, filling up
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={16 + i * 35}
              y="42"
              width="28"
              height="22"
              rx="3"
              fill="currentColor"
              fillOpacity={i < (activa ? 4 : 2) ? 0.35 : 0}
              className={t}
              style={{ transitionDelay: `${i * 90}ms` }}
            />
          ))}
          <path d="M16 80h168" opacity=".5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${16 + i * 33.6} 77v6`} opacity=".5" />
          ))}
          <path d="M70 100a12 12 0 1 0 4-9" />
          <path d="M72 86l2 5 5-2" />
          <path d="M94 100h52" opacity=".5" />
          <path d="M16 26h60" opacity=".5" />
        </g>
      )}
      {indice === 3 && (
        // Running system + the key that's yours
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="18" y={20 + i * 28} width="84" height="22" rx="4" />
              <circle cx="30" cy={31 + i * 28} r="2.2" fill="currentColor" fillOpacity={activa ? 1 : 0.3} stroke="none" className={t} style={{ transitionDelay: `${i * 120}ms` }} />
              <path d={`M42 ${31 + i * 28}h${i === 1 ? 34 : 48}`} opacity=".5" />
            </g>
          ))}
          <g className={t} style={{ transform: activa ? 'translateX(0)' : 'translateX(10px)', opacity: activa ? 1 : 0.6 }}>
            <circle cx="140" cy="58" r="16" />
            <circle cx="140" cy="58" r="5" />
            <path d="M156 58h28M172 58v10M180 58v7" />
          </g>
        </g>
      )}
    </svg>
  )
}
