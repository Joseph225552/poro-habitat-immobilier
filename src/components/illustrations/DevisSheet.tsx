/**
 * Illustration abstraite d'un dossier d'étude (plan + quantitatif) : aucun montant,
 * aucune donnée réelle — simple représentation visuelle de la préparation d'un devis.
 */
export function DevisSheet({ className = '' }: { className?: string }) {
  const rows = [0, 1, 2, 3, 4, 5, 6]
  return (
    <svg viewBox="0 0 420 520" className={className} role="img" aria-label="Illustration d’un dossier d’étude et de devis (sans données réelles)">
      <rect x="40" y="30" width="340" height="460" rx="10" fill="#e9e6e0" transform="rotate(-4 210 260)" />
      <rect x="40" y="30" width="340" height="460" rx="10" fill="#ffffff" stroke="#eae8e5" />
      <rect x="64" y="58" width="120" height="10" rx="5" fill="#151515" />
      <rect x="64" y="78" width="80" height="6" rx="3" fill="#c9c5be" />
      <rect x="300" y="56" width="56" height="28" rx="6" fill="#a81720" />
      <rect x="64" y="112" width="292" height="1" fill="#eae8e5" />
      <rect x="64" y="124" width="140" height="8" rx="4" fill="#5f5f5f" />
      <rect x="300" y="124" width="56" height="8" rx="4" fill="#5f5f5f" />
      {rows.map((r) => (
        <g key={r} transform={`translate(0 ${150 + r * 34})`}>
          <rect x="64" y="0" width={150 + ((r * 37) % 70)} height="7" rx="3.5" fill="#d8d4cd" />
          <rect x="64" y="12" width={90 + ((r * 23) % 50)} height="5" rx="2.5" fill="#ebe8e3" />
          <rect x={300 + ((r * 11) % 18)} y="2" width={56 - ((r * 11) % 18)} height="7" rx="3.5" fill="#d8d4cd" />
          <rect x="64" y="27" width="292" height="1" fill="#f1efeb" />
        </g>
      ))}
      <rect x="220" y="405" width="136" height="1" fill="#151515" />
      <rect x="220" y="418" width="60" height="9" rx="4.5" fill="#151515" />
      <rect x="300" y="418" width="56" height="9" rx="4.5" fill="#a81720" />
      <text x="64" y="462" fontFamily="Inter, sans-serif" fontSize="10" fill="#5f5f5f">Illustration — aucun montant, document fictif</text>
    </svg>
  )
}
