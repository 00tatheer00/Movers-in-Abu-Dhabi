/** Hand-built spot illustrations for the two featured service cards. */
export function ApartmentArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden style={{ direction: "ltr" }}>
      <ellipse cx="160" cy="206" rx="140" ry="10" fill="currentColor" opacity=".08" />
      <rect x="70" y="30" width="110" height="176" rx="6" fill="#13284a" />
      <rect x="180" y="70" width="70" height="136" rx="6" fill="#1c3763" />
      {Array.from({ length: 7 }).flatMap((_, r) =>
        [0, 1, 2].map((c) => <rect key={`a${r}${c}`} x={84 + c * 30} y={44 + r * 22} width="18" height="12" rx="2" fill={(r + c) % 3 === 0 ? "#f2c46d" : "#2c4a7c"} />),
      )}
      {Array.from({ length: 5 }).flatMap((_, r) =>
        [0, 1].map((c) => <rect key={`b${r}${c}`} x={192 + c * 28} y={84 + r * 22} width="16" height="12" rx="2" fill={(r + c) % 2 === 0 ? "#2c4a7c" : "#f2c46d"} />),
      )}
      <rect x="112" y="178" width="26" height="28" rx="3" fill="#f2a93b" />
      {/* boxes */}
      <g>
        <rect x="236" y="168" width="40" height="38" rx="3" fill="#c8955b" />
        <rect x="252" y="168" width="8" height="38" fill="#e8c88f" />
        <rect x="246" y="140" width="30" height="28" rx="3" fill="#b9864f" />
        <rect x="258" y="140" width="6" height="28" fill="#e8c88f" />
        <rect x="30" y="176" width="34" height="30" rx="3" fill="#c8955b" />
        <rect x="44" y="176" width="7" height="30" fill="#e8c88f" />
      </g>
    </svg>
  );
}

export function VillaArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden style={{ direction: "ltr" }}>
      <ellipse cx="160" cy="206" rx="140" ry="10" fill="currentColor" opacity=".08" />
      {/* palm */}
      <path d="M262 206 C258 160 262 120 270 96" stroke="#8a6a43" strokeWidth="7" fill="none" strokeLinecap="round" />
      {[[-40, -6], [-30, 18], [34, -4], [26, 20], [0, -30]].map(([dx, dy], i) => (
        <path key={i} d={`M270 96 q ${dx / 2} ${dy - 14} ${dx} ${dy}`} stroke="#2f9e7a" strokeWidth="9" fill="none" strokeLinecap="round" />
      ))}
      {/* villa */}
      <rect x="40" y="110" width="190" height="96" rx="4" fill="#fbf9f5" />
      <rect x="40" y="96" width="190" height="16" rx="3" fill="#f2a93b" />
      <rect x="120" y="62" width="110" height="36" rx="3" fill="#fbf9f5" />
      <rect x="116" y="54" width="118" height="10" rx="3" fill="#f2a93b" />
      <rect x="134" y="72" width="34" height="18" rx="2" fill="#2c4a7c" />
      <rect x="180" y="72" width="34" height="18" rx="2" fill="#f2c46d" />
      <rect x="56" y="128" width="44" height="34" rx="2" fill="#2c4a7c" />
      <rect x="168" y="128" width="44" height="34" rx="2" fill="#f2c46d" />
      <rect x="116" y="150" width="34" height="56" rx="3" fill="#13284a" />
      <circle cx="143" cy="180" r="2.5" fill="#f2a93b" />
      <rect x="30" y="200" width="210" height="6" rx="2" fill="#e6e0d4" />
      {/* sofa being moved */}
      <rect x="250" y="182" width="52" height="18" rx="5" fill="#13284a" />
      <rect x="250" y="172" width="52" height="14" rx="5" fill="#1c3763" />
    </svg>
  );
}
