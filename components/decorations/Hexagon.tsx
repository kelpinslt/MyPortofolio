export type HexagonOrientation = "pointy" | "flat";

export interface HexagonProps {
  size?: number;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  opacity?: number;
  rotation?: number;
  orientation?: HexagonOrientation;
  glow?: boolean;
  className?: string;
}

const POINTY_POINTS = "50,2 98,30 98,86 50,114 2,86 2,30";
const FLAT_POINTS = "30,2 86,2 114,50 86,98 30,98 2,50";

export function Hexagon({
  size = 120,
  strokeColor = "rgba(255, 45, 45, 0.45)",
  fillColor = "rgba(255, 20, 20, 0.025)",
  strokeWidth = 1.5,
  opacity = 1,
  rotation = 0,
  orientation = "pointy",
  glow = false,
  className = "",
}: HexagonProps) {
  const safeSize = Math.max(12, size);
  const clampedOpacity = Math.min(1, Math.max(0, opacity));
  const isPointy = orientation === "pointy";
  const width = isPointy ? safeSize : Math.round(safeSize * 1.16);
  const height = isPointy ? Math.round(safeSize * 1.16) : safeSize;
  const viewBox = isPointy ? "0 0 100 116" : "0 0 116 100";
  const points = isPointy ? POINTY_POINTS : FLAT_POINTS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        opacity: clampedOpacity,
        transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
        filter: glow ? "drop-shadow(0 0 12px rgba(239, 43, 43, 0.25))" : undefined,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
        className="block h-auto w-auto"
      >
        <polygon
          points={points}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
