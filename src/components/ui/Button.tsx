import type { ReactNode } from "react";

type Variant = "amber" | "ink" | "outline-light" | "outline-dark";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  amber: "bg-amber text-iron hover:bg-amber-bright",
  ink: "bg-iron text-white hover:bg-iron-soft",
  "outline-light":
    "border-2 border-white/70 text-white hover:border-white hover:bg-white hover:text-iron",
  "outline-dark":
    "border-2 border-iron text-iron hover:bg-iron hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export function Button({
  href,
  variant = "amber",
  size = "md",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 rounded-[4px] font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
