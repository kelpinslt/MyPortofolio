export type GlowVariant =
  | "ambient"
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "certificates"
  | "corner"
  | "center";

export type GlowIntensity = "subtle" | "medium" | "strong";

export interface GlowLayerProps {
  variant?: GlowVariant;
  intensity?: GlowIntensity;
  color?: string;
  className?: string;
}

const INTENSITY_OPACITY: Record<GlowIntensity, number> = {
  subtle: 0.45,
  medium: 0.75,
  strong: 1,
};

function getGlowBackground(variant: GlowVariant, color?: string): string {
  if (color) {
    if (variant === "center") {
      return `radial-gradient(circle at 50% 50%, ${color} 0%, transparent 70%)`;
    }
    return `radial-gradient(circle at 50% 50%, ${color} 0%, transparent 68%)`;
  }

  switch (variant) {
    case "hero":
      return "radial-gradient(circle at 75% 42%, rgba(189, 18, 25, 0.22) 0%, rgba(103, 0, 0, 0.12) 34%, transparent 68%)";
    case "about":
      return "radial-gradient(circle at 78% 50%, rgba(229, 49, 53, 0.2) 0%, rgba(169, 0, 0, 0.11) 36%, transparent 70%), radial-gradient(circle at 12% 18%, rgba(101, 0, 0, 0.16) 0%, transparent 55%)";
    case "skills":
      return "radial-gradient(circle at 18% 15%, rgba(255, 45, 45, 0.14) 0%, transparent 52%), radial-gradient(circle at 86% 85%, rgba(179, 0, 0, 0.18) 0%, transparent 58%)";
    case "projects":
      return "radial-gradient(circle at 88% 12%, rgba(239, 43, 43, 0.15) 0%, transparent 48%), radial-gradient(circle at 10% 88%, rgba(127, 29, 29, 0.18) 0%, transparent 52%)";
    case "certificates":
      return "radial-gradient(circle at 82% 16%, rgba(239, 32, 39, 0.16) 0%, transparent 50%), radial-gradient(circle at 14% 82%, rgba(127, 16, 21, 0.18) 0%, transparent 52%)";
    case "corner":
      return "radial-gradient(circle at 50% 50%, rgba(239, 43, 43, 0.22) 0%, rgba(127, 16, 21, 0.1) 40%, transparent 72%)";
    case "center":
      return "radial-gradient(ellipse at 50% 50%, rgba(255, 45, 45, 0.16) 0%, rgba(127, 16, 21, 0.08) 42%, transparent 74%)";
    case "ambient":
    default:
      return "radial-gradient(circle at 15% 20%, rgba(239, 43, 43, 0.12) 0%, transparent 45%), radial-gradient(circle at 85% 75%, rgba(127, 16, 21, 0.16) 0%, transparent 50%)";
  }
}

export function GlowLayer({
  variant = "ambient",
  intensity = "medium",
  color,
  className = "",
}: GlowLayerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${
        className ? className : "absolute inset-0"
      }`}
      style={{
        background: getGlowBackground(variant, color),
        opacity: INTENSITY_OPACITY[intensity],
      }}
    />
  );
}
