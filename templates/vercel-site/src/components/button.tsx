import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  outline: "border-2 border-ink hover:bg-ink hover:text-surface",
};

interface Style {
  variant?: keyof typeof styles;
  /** Layout only, such as margins. Don't override colour or size. */
  className?: string;
}

function classes({ variant = "primary", className = "" }: Style) {
  return `inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-bold transition-colors ${styles[variant]} ${className}`.trim();
}

export function Button({ variant, className, type = "button", ...props }: Style & ComponentProps<"button">) {
  return <button type={type} className={classes({ variant, className })} {...props} />;
}

export function ButtonLink({ variant, className, ...props }: Style & ComponentProps<typeof Link>) {
  return <Link className={classes({ variant, className })} {...props} />;
}
