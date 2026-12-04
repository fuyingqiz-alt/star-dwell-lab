/** Drawn star map used where no photograph exists yet, so nothing is implied about a finished product. */
const stars = [["Spica", 96, 250], ["Regulus", 210, 150], ["Capella", 120, 96], ["Sirius", 196, 300], ["Procyon", 70, 170]] as const;
export default function StarPlate({ label }: { label: string }) {
  return <svg role="img" aria-label={label} viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full cosmos-band text-primary">
    <g fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.55">
      {[150, 112, 74, 36].map(r => <circle key={r} cx="150" cy="200" r={r} strokeDasharray={r === 112 ? "2 5" : undefined} />)}
      {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={150 + 36 * Math.cos(a)} y1={200 + 36 * Math.sin(a)} x2={150 + 150 * Math.cos(a)} y2={200 + 150 * Math.sin(a)} opacity="0.5" />; })}
      <polyline points={stars.map(([, x, y]) => `${x},${y}`).join(" ")} strokeWidth="0.8" opacity="0.9" />
    </g>
    {stars.map(([name, x, y]) => <g key={name} fill="currentColor"><circle cx={x} cy={y} r="3.2" /><circle cx={x} cy={y} r="8" opacity="0.18" /><text x={x + 12} y={y + 4} fontSize="9" letterSpacing="2" opacity="0.85">{name.toUpperCase()}</text></g>)}
  </svg>;
}
