import type { CSSProperties } from "react";

const MARK = "/new-logos/ring-mark-slate.png";
const MARK_LIGHT = "/new-logos/ring-mark-light.png";
const MARK_PANEL = "/new-logos/ring-mark-panel.png";

/** Ring mark in the site palette, cropped to the artwork so it sits on a baseline.
 *  `adaptive` swaps to the pale version in dark mode and inverse panels. */
export function BrandMark({
  className = "h-7 w-auto",
  adaptive = true,
}: {
  className?: string;
  adaptive?: boolean;
}) {
  const img = (src: string, variant: string) => (
    <img
      src={src}
      alt=""
      width={240}
      height={240}
      className={`${variant} shrink-0 object-contain ${className}`}
    />
  );
  if (!adaptive) return img(MARK, "");
  return (
    <>
      {img(MARK, "brand-mark-ink")}
      {img(MARK_LIGHT, "brand-mark-pale")}
      {img(MARK_PANEL, "brand-mark-panel")}
    </>
  );
}

const SIZES = {
  sm: "text-sm",
  md: "text-[1.0625rem]",
  lg: "text-[1.625rem]",
};

/* Fixed light colours for a light card that sits inside a dark panel. */
const LIGHT_TONE = {
  "--text": "#162429",
  "--logo": "#24476b",
  "--on-logo": "#f4f5f2",
} as CSSProperties;

/** Wordmark: ORBIT, the ring as the "1", then LAB highlighted. */
export function BrandLockup({
  size = "md",
  tone,
}: {
  size?: keyof typeof SIZES;
  tone?: "light";
}) {
  return (
    <span
      role="img"
      aria-label="Orbit1Lab"
      style={tone === "light" ? LIGHT_TONE : undefined}
      className={`inline-flex items-center whitespace-nowrap font-medium uppercase leading-none tracking-[0.02em] text-main ${SIZES[size]}`}
    >
      <span>Orbit</span>
      {/* Ring and LAB block share one height so their edges line up. */}
      <BrandMark className="ml-[0.16em] h-[1.32em] w-auto" adaptive={tone !== "light"} />
      <span className="ml-[0.22em] inline-flex h-[1.32em] items-center bg-[var(--logo)] px-[0.28em] text-[var(--on-logo)]">
        Lab
      </span>
    </span>
  );
}
