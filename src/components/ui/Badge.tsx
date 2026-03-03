import { cn } from "@/lib/utils/cn";

const variants = {
  default: "bg-sage/20 text-leaf",
  earth: "bg-earth/10 text-earth",
  sun: "bg-sun/10 text-sun",
  water: "bg-water/10 text-water",
  outline: "border border-border text-gray-600",
} as const;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> { variant?: keyof typeof variants; }

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", variants[variant], className)} {...props} />;
}
