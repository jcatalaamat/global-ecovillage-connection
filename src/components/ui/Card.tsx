import { cn } from "@/lib/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> { children: React.ReactNode; }

export function Card({ className, children, ...props }: CardProps) {
  return <div className={cn("rounded-xl border border-border bg-white shadow-sm overflow-hidden", className)} {...props}>{children}</div>;
}

export function CardHeader({ className, children, ...props }: CardProps) {
  return <div className={cn("px-5 pt-5 pb-3", className)} {...props}>{children}</div>;
}

export function CardContent({ className, children, ...props }: CardProps) {
  return <div className={cn("px-5 pb-5", className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: CardProps) {
  return <div className={cn("px-5 py-3 border-t border-border bg-gray-100/50", className)} {...props}>{children}</div>;
}
