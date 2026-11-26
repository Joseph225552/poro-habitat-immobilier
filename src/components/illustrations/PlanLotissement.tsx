/**
 * Plan de lotissement illustratif (vectoriel) : lots numérotés, voies, bornes.
 * Document de démonstration, sans lien avec un projet foncier réel.
 */
type Props = { className?: string; title?: string }

const small = { fontFamily: 'Inter, sans-serif', fontSize: 10, fill: '#5f5f5f' }

export function PlanLotissement({ className = '', title = 'Plan de lotissement illustratif' }: Props) {
  const cols = 5
  const rows = 3
  const lw = 110
  const lh = 120
  const road = 34
  const x0 = 60
  const y0 = 60
  const lots = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = x0 + road + c * (lw + road)
      const y = y0 + road + r * (lh + road)
      const n = r * cols + c + 1
      const sold = (c * 7 + r * 3) % 5 === 0
      lots.push(
        <g key={n}>
          <rect x={x} y={y} width={lw} height={lh} fill={sold ? '#f3e3e4' : '#ffffff'} stroke="#151515" strokeWidth="1.2" />
          {[[x, y], [x + lw, y], [x + lw, y + lh], [x, y + lh]].map(([bx, by]) => (
            <rect key={`${bx}-${by}`} x={bx - 3} y={by - 3} width="6" height="6" fill="#a81720" />
          ))}
          <text x={x + lw / 2} y={y + lh / 2 - 2} textAnchor="middle" fontFamily="Manrope, Inter, sans-serif" fontSize="18" fontWeight="700" fill="#151515">
            {String(n).padStart(2, '0')}
          </text>
          <text x={x + lw / 2} y={y + lh / 2 + 16} textAnchor="middle" {...small}>
            ≈ 430 m²
          </text>
        </g>,
      )
    }
  const W = cols * lw + (cols + 1) * road
  const H = rows * lh + (rows + 1) * road
  return (
    <svg viewBox={`0 0 ${W + 120} ${H + 150}`} className={className} role="img" aria-label={title}>
      <defs>
        <pattern id="pl-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#e4e1dc" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="#fbfaf7" />
      <rect width="100%" height="100%" fill="url(#pl-grid)" />
      <rect x={x0} y={y0} width={W} height={H} fill="#e8c9b4" opacity="0.55" />
      {lots}
      <rect x={x0 - 30} y={y0 + H + 14} width={W + 60} height="30" fill="#4a4744" />
      <path d={`M${x0 - 30} ${y0 + H + 29}H${x0 + W + 30}`} stroke="#fbfaf7" strokeWidth="2" strokeDasharray="14 10" />
      <text x={x0} y={y0 + H + 66} {...small} fill="#151515" fontWeight={700}>VOIE PRINCIPALE</text>
      <g transform={`translate(${x0} ${y0 - 34})`}>
        <rect width="12" height="12" fill="#ffffff" stroke="#151515" />
        <text x="18" y="10" {...small}>Lot disponible (exemple)</text>
        <rect x="160" width="12" height="12" fill="#f3e3e4" stroke="#151515" />
        <text x="178" y="10" {...small}>Lot attribué (exemple)</text>
        <rect x="320" y="3" width="6" height="6" fill="#a81720" />
        <text x="332" y="10" {...small}>Borne</text>
      </g>
      <g transform={`translate(${x0 + W - 300} ${y0 + H + 70})`}>
        <rect width="330" height="42" fill="#fff" stroke="#151515" />
        <text x="12" y="17" {...small} fill="#151515" fontWeight={700}>PLAN DE LOTISSEMENT — ILLUSTRATION</text>
        <text x="12" y="32" {...small}>Superficies fictives · document non contractuel</text>
      </g>
    </svg>
  )
}
