import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "tertiary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

/**
 * The pill button.
 *
 * Fully rounded, no border, no shadow. Electric blue is the only chromatic
 * fill and it is reserved for the primary action on a view; everything else
 * sits on a quiet neutral wash. State is communicated by a fill shift, not by
 * motion — nothing translates, nothing overshoots.
 */
const base =
  "inline-flex items-center justify-center gap-2 select-none whitespace-nowrap " +
  "rounded-full font-normal " +
  "transition-colors duration-fast ease-standard " +
  "disabled:opacity-40 disabled:pointer-events-none " +
  "focus-visible:outline-none";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary: "bg-surface-2 text-foreground hover:bg-border",
  tertiary: "bg-surface-1 text-foreground hover:bg-surface-2",
  ghost: "bg-transparent text-link hover:bg-surface-1",
  danger: "bg-danger text-white hover:brightness-110",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-4 text-[length:var(--text-sm)]",
  md: "h-11 px-5 text-[length:var(--text-base)]",
  lg: "h-12 px-7 text-[length:var(--text-md)]",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, ...props }, ref) => (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  ),
);
Button.displayName = "Button";

/**
 * A small circular icon chip that can ride inside a button. Kept subtle — a
 * translucent wash rather than a hard white disc.
 */
export function ButtonIcon({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20",
        className,
      )}
    >
      {children}
    </span>
  );
}
