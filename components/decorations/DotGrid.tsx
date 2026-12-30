export interface DotGridProps {
  columns?: number;
  rows?: number;
  dotSize?: number;
  gap?: number;
  color?: string;
  opacity?: number;
  className?: string;
}

export function DotGrid({
  columns = 5,
  rows = 5,
  dotSize = 4,
  gap = 18,
  color = "rgba(239, 52, 56, 0.6)",
  opacity = 0.35,
  className = "",
}: DotGridProps) {
  const safeCols = Math.max(1, Math.floor(columns));
  const safeRows = Math.max(1, Math.floor(rows));
  const safeDotSize = Math.max(1, dotSize);
  const safeGap = Math.max(0, gap);
  const clampedOpacity = Math.min(1, Math.max(0, opacity));

  const step = safeDotSize + safeGap;
  const radius = safeDotSize / 2;
  const width = safeCols * safeDotSize + (safeCols - 1) * safeGap;
  const height = safeRows * safeDotSize + (safeRows - 1) * safeGap;

  const dots: Array<{ key: string; cx: number; cy: number }> = [];
  for (let row = 0; row < safeRows; row += 1) {
    for (let col = 0; col < safeCols; col += 1) {
      dots.push({
        key: `${row}-${col}`,
        cx: col * step + radius,
        cy: row * step + radius,
      });
    }
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity: clampedOpacity }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
        className="block h-auto max-w-full"
      >
        {dots.map((dot) => (
          <circle
            key={dot.key}
            cx={dot.cx}
            cy={dot.cy}
            r={radius}
            fill={color}
          />
        ))}
      </svg>
    </div>
  );
}
