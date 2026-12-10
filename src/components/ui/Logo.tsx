import Image from "next/image";

// The files in public/images/logo are web copies of the client logo, cropped
// above the phone number that is baked into the original artwork. The
// untouched originals live in /assets/logo-originals (not publicly served).
const W = 720;
const H = 372;

export function Logo({
  variant,
  height,
  className = "",
  sizes,
}: {
  variant: "ink" | "white";
  /** Rendered height in px. Width follows the logo's aspect ratio. */
  height: number;
  className?: string;
  /** Widest size the logo is drawn at, in px (defaults to the width from `height`). */
  sizes?: number;
}) {
  const width = Math.round((height * W) / H);
  return (
    <Image
      src={`/images/logo/cs-septic-logo-${variant}-web.png`}
      alt="CS Septic & Services"
      width={width}
      height={height}
      sizes={`${sizes ?? width}px`}
      className={`shrink-0 ${className}`}
    />
  );
}
