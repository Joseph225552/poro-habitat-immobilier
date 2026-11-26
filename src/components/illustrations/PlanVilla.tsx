/**
 * Plan de principe illustratif d'une villa (vectoriel). Document de démonstration :
 * il ne correspond à aucun projet réel ni à aucun plan produit par l'entreprise.
 */
type Props = { className?: string; title?: string; slice?: boolean }

const wall = { stroke: '#151515', strokeWidth: 6, strokeLinecap: 'square' as const, fill: 'none' }
const thin = { stroke: '#151515', strokeWidth: 1.2, fill: 'none' }
const label = { fontFamily: 'Inter, sans-serif', fontSize: 13, fill: '#292929', fontWeight: 600, letterSpacing: '0.04em' }
const small = { fontFamily: 'Inter, sans-serif', fontSize: 10, fill: '#5f5f5f' }

export function PlanVilla({ className = '', title = 'Plan de principe illustratif d’une villa', slice = false }: Props) {
  return (
    <svg viewBox="0 0 800 560" className={className} role="img" aria-label={title} preserveAspectRatio={slice ? 'xMidYMid slice' : undefined}>
      <defs>
        <pattern id="pv-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#e4e1dc" strokeWidth="0.6" />
        </pattern>
        <pattern id="pv-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V8" stroke="#a81720" strokeWidth="1" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="800" height="560" fill="#fbfaf7" />
      <rect width="800" height="560" fill="url(#pv-grid)" />
      {/* Terrasse et piscine */}
      <rect x="120" y="390" width="420" height="80" fill="url(#pv-hatch)" stroke="#a81720" strokeWidth="1" strokeDasharray="4 4" />
      <rect x="570" y="390" width="150" height="110" rx="4" fill="#dff1f3" stroke="#3d8f9c" strokeWidth="1.5" />
      {/* Murs extérieurs */}
      <path d="M120 90H540V390H120Z" {...wall} />
      <path d="M540 150H700V390H540" {...wall} />
      {/* Cloisons */}
      <path d="M330 90V250M120 250H260M300 250H330M330 250H420M460 250H540M420 250V390M540 250H600M640 250H700" {...wall} strokeWidth={4} />
      {/* Ouvertures (baies) */}
      <path d="M160 390H380M440 390H520" stroke="#fbfaf7" strokeWidth="8" />
      <path d="M160 390H380M440 390H520" stroke="#151515" strokeWidth="1.5" />
      <path d="M180 90H280M380 90H500M700 200V330" stroke="#fbfaf7" strokeWidth="8" />
      <path d="M180 90H280M380 90H500M700 200V330" stroke="#151515" strokeWidth="1.5" />
      {/* Portes (arcs) */}
      <path d="M260 250A40 40 0 0 1 300 290" {...thin} />
      <path d="M420 250A40 40 0 0 0 460 290" {...thin} />
      <path d="M600 250A40 40 0 0 1 640 290" {...thin} />
      <path d="M540 300H545" stroke="#a81720" strokeWidth="6" />
      {/* Mobilier schématique */}
      <rect x="160" y="300" width="120" height="44" rx="6" {...thin} />
      <circle cx="380" cy="320" r="26" {...thin} />
      <rect x="360" y="110" width="150" height="30" {...thin} />
      <rect x="150" y="120" width="70" height="90" rx="4" {...thin} />
      <rect x="590" y="290" width="70" height="80" rx="4" {...thin} />
      {/* Libellés */}
      <text x="190" y="285" {...label}>SÉJOUR</text>
      <text x="345" y="200" {...label}>CUISINE</text>
      <text x="230" y="175" {...label}>CHAMBRE 1</text>
      <text x="440" y="315" {...label}>SDE</text>
      <text x="575" y="215" {...label}>CHAMBRE 2</text>
      <text x="255" y="440" {...label} fill="#a81720">TERRASSE</text>
      <text x="610" y="450" {...label} fill="#3d8f9c">BASSIN</text>
      {/* Cotes */}
      <path d="M120 60H700M120 54V66M540 54V66M700 54V66" stroke="#5f5f5f" strokeWidth="1" />
      <text x="310" y="52" {...small}>16,00 m</text>
      <text x="600" y="52" {...small}>6,00 m</text>
      <path d="M80 90V390M74 90H86M74 390H86" stroke="#5f5f5f" strokeWidth="1" />
      <text x="40" y="245" {...small}>9,00 m</text>
      {/* Nord */}
      <g transform="translate(740 90)">
        <circle r="18" fill="none" stroke="#151515" strokeWidth="1" />
        <path d="M0 -14L6 8L0 3L-6 8Z" fill="#a81720" />
        <text x="-4" y="-22" {...small} fill="#151515">N</text>
      </g>
      {/* Cartouche */}
      <g transform="translate(470 505)">
        <rect width="310" height="42" fill="#fff" stroke="#151515" strokeWidth="1" />
        <text x="12" y="17" {...small} fill="#151515" fontWeight={700}>PLAN DE PRINCIPE — ILLUSTRATION</text>
        <text x="12" y="32" {...small}>Document de démonstration · non contractuel</text>
      </g>
    </svg>
  )
}
