"use client";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface RatingProps { value: number; max?: number; size?: "sm" | "md" | "lg"; onChange?: (value: number) => void; readonly?: boolean; }
const sizeMap = { sm: "h-3.5 w-3.5", md: "h-4 w-4", lg: "h-5 w-5" };

export function Rating({ value, max = 5, size = "md", onChange, readonly = true }: RatingProps) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${value} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.round(value);
        return (
          <button key={i} type="button" disabled={readonly} onClick={() => onChange?.(i + 1)}
            className={cn("transition-colors", readonly ? "cursor-default" : "cursor-pointer hover:scale-110", filled ? "text-sun" : "text-gray-300")}>
            <Star className={cn(sizeMap[size], filled && "fill-current")} />
          </button>
        );
      })}
    </div>
  );
}
