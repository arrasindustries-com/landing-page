/* eslint-disable react-refresh/only-export-components */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--button-bg)] text-[var(--button-text)] hover:bg-[var(--button-hover)]",
        accent:
          "bg-[#975a16] text-white hover:bg-[#7a4e0c]",
        outline:
          "border border-[var(--border-strong)] bg-transparent text-[var(--text)] hover:border-[var(--text)] hover:bg-[var(--surface-strong)]",
        inverse:
          "bg-[var(--ink-text)] text-[var(--ink)] hover:bg-white",
        inkOutline:
          "border border-[var(--ink-border)] bg-transparent text-[var(--ink-text)] hover:border-[var(--ink-muted)] hover:bg-[var(--ink-2)]",
        ghost:
          "text-sm text-[var(--text-muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]",
        secondary:
          "text-sm bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-strong)]",
      },
      size: {
        default: "h-12 px-5 text-[15px]",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-7 text-base",
        icon: "h-11 w-11 rounded-full text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
