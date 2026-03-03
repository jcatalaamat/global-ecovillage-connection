import type { Review } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { formatDateRelative } from "@/lib/utils/format";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-border py-5 last:border-0">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Rating value={review.rating} size="sm" />
            <span className="text-sm font-medium text-charcoal">{review.title}</span>
          </div>
          <p className="text-xs text-gray-400">{review.profile?.name ?? "Anonymous"} &middot; {formatDateRelative(review.created_at)}</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{review.body}</p>
    </div>
  );
}
