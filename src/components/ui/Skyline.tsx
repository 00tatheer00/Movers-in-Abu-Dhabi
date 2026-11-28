/** Stylised Abu Dhabi skyline silhouette with softly twinkling windows. */
const towers: [number, number, number, string?][] = [
  // x, width, height, shape
  [0, 60, 120], [55, 42, 190], [95, 70, 150], [160, 36, 250, "spire"], [192, 80, 170], [268, 50, 300, "curve"],
  [312, 50, 330, "curve"], [356, 44, 280, "curve"], [400, 90, 140], [520, 160, 90, "dome"], [690, 60, 210],
  [745, 40, 260, "spire"], [782, 85, 180], [862, 55, 320, "slant"], [912, 70, 230], [978, 45, 160], [1018, 90, 270, "slant"],
  [1104, 60, 200], [1160, 40, 140], [1196, 100, 240], [1290, 60, 170], [1345, 95, 120],
];

export default function Skyline({ className = "" }: { className?: string }) {
  const windows: { x: number; y: number; d: number }[] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  towers.forEach(([x, w, h, shape]) => {
    if (shape === "dome") return;
    for (let yy = 400 - h + 24; yy < 390; yy += 16)
      for (let xx = x + 8; xx < x + w - 8; xx += 12) if (rnd() > 0.72) windows.push({ x: xx, y: yy, d: rnd() * 4 });
  });
  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden style={{ direction: "ltr" }}>
      <defs>
        <linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13284a" />
          <stop offset="1" stopColor="#0d1f3d" />
        </linearGradient>
      </defs>
      <g fill="url(#sky-fade)">
        {towers.map(([x, w, h, shape], i) => {
          const top = 400 - h;
          if (shape === "dome")
            return (
              <g key={i}>
                <rect x={x} y={top + 30} width={w} height={h - 30} />
                <path d={`M${x + 40} ${top + 32} a40 40 0 0 1 80 0z`} />
                <path d={`M${x + 8} ${top + 32} a14 14 0 0 1 28 0z M${x + 124} ${top + 32} a14 14 0 0 1 28 0z`} />
                <rect x={x - 8} y={top - 60} width={7} height={h + 60} />
                <rect x={x + w + 1} y={top - 60} width={7} height={h + 60} />
                <path d={`M${x - 8} ${top - 60} l3.5 -14 3.5 14z M${x + w + 1} ${top - 60} l3.5 -14 3.5 14z`} />
              </g>
            );
          if (shape === "curve") return <path key={i} d={`M${x} 400 V${top + 40} Q${x + w / 2} ${top - 30} ${x + w} ${top + 40} V400z`} />;
          if (shape === "slant") return <path key={i} d={`M${x} 400 V${top + 30} L${x + w} ${top} V400z`} />;
          if (shape === "spire") return <path key={i} d={`M${x} 400 V${top + 20} L${x + w / 2} ${top - 40} L${x + w} ${top + 20} V400z`} />;
          return <rect key={i} x={x} y={top} width={w} height={h} />;
        })}
      </g>
      <g fill="#f2c46d">
        {windows.map((w, i) => (
          <rect key={i} x={w.x} y={w.y} width="4" height="6" className="twinkle" style={{ animationDelay: `${w.d}s` }} />
        ))}
      </g>
    </svg>
  );
}
