import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils/cn";

const variants = {
  default: "bg-leaf text-white hover:bg-leaf-light",
  secondary: "bg-sage/20 text-leaf hover:bg-sage/30",
  outline: "border border-border text-charcoal hover:bg-gray-100",
  ghost: "text-gray-600 hover:bg-gray-100 hover:text-charcoal",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
  sun: "bg-sun text-white hover:bg-sun-light",
} as const;

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10",
} as const;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant], sizes[size], className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
