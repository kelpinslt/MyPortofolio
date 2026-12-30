export interface NoiseLayerProps {
  className?: string;
  opacity?: number;
  fixed?: boolean;
}

const NOISE_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function NoiseLayer({
  className = "",
  opacity = 0.04,
  fixed = false,
}: NoiseLayerProps) {
  const clampedOpacity = Math.min(1, Math.max(0, opacity));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        fixed ? "fixed inset-0" : "absolute inset-0"
      } ${className}`}
      style={{
        backgroundImage: NOISE_SVG_DATA_URI,
        backgroundRepeat: "repeat",
        backgroundSize: "160px 160px",
        opacity: clampedOpacity,
      }}
    />
  );
}
