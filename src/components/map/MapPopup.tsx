import Link from "next/link";
import Image from "next/image";
import { Star, MapPin } from "lucide-react";
import type { Village } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { villageTypes } from "@/lib/constants";

interface MapPopupProps { village: Village; }

export function MapPopup({ village }: MapPopupProps) {
  const typeLabel = villageTypes.find((t) => t.value === village.type)?.label ?? village.type;
  return (
    <div className="w-[260px]">
      {village.cover_image && (
        <div className="relative h-32 w-full">
          <Image src={village.cover_image} alt={village.name} fill className="object-cover" />
        </div>
      )}
      <div className="p-3">
        <Badge className="mb-1.5 text-[10px]">{typeLabel}</Badge>
        <h3 className="font-serif text-base text-charcoal leading-snug mb-1">{village.name}</h3>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <MapPin className="h-3 w-3" />{village.region}, {village.country}
        </div>
        {village.short_description && <p className="text-xs text-gray-500 line-clamp-2 mb-2">{village.short_description}</p>}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-sun fill-sun" />
            <span className="text-xs font-medium text-charcoal">{village.average_rating > 0 ? village.average_rating.toFixed(1) : "New"}</span>
            {village.review_count > 0 && <span className="text-xs text-gray-400">({village.review_count})</span>}
          </div>
          <Link href={`/villages/${village.slug}`} className="text-xs font-medium text-leaf hover:underline">View details</Link>
        </div>
      </div>
    </div>
  );
}
