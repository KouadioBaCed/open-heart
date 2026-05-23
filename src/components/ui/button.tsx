import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-heading font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-pink disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-pink text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-18px_rgba(242,24,141,0.55)]",
        green:
          "bg-brand-green text-white shadow-[0_20px_50px_-18px_rgba(94,209,63,0.55)] hover:-translate-y-0.5",
        outline:
          "border-2 border-white/70 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-ink",
        ghost: "text-ink hover:bg-cloud",
        dark: "bg-ink text-white hover:-translate-y-0.5 hover:bg-ink/90",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-[15px]",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/** Bouton du design system. Rendu en <a> via `as` non requis ici : on garde le <button>. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
