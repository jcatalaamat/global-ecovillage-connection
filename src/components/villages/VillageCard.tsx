import Link from "next/link";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import type { Village } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { villageTypes } from "@/lib/constants";

export function VillageCard({ village }: { village: Village }) {
  const typeLabel = villageTypes.find((t) => t.value === village.type)?.label ?? village.type;
  return (
    <Link href={`/villages/${village.slug}`}>
      <Card className="group h-full transition-shadow hover:shadow-md">
        <div className="relative h-48 w-full overflow-hidden">
          {village.cover_image ? (
            <Image src={village.cover_image} alt={village.name} fill className="object-cover transition-transform group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center bg-sage/10"><MapPin className="h-10 w-10 text-sage" /></div>
          )}
          <div className="absolute top-3 left-3"><Badge>{typeLabel}</Badge></div>
        </div>
        <div className="p-4">
          <h3 className="font-serif text-lg text-charcoal group-hover:text-leaf transition-colors">{village.name}</h3>
          <div className="flex items-center gap-1 text-sm text-gray-500 mt-1 mb-2"><MapPin className="h-3.5 w-3.5" />{village.region}, {village.country}</div>
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{village.short_description}</p>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-sun fill-sun" />
            <span className="text-sm font-medium text-charcoal">{village.average_rating > 0 ? village.average_rating.toFixed(1) : "New"}</span>
            {village.review_count > 0 && <span className="text-sm text-gray-400">({village.review_count} reviews)</span>}
          </div>
        </div>
      </Card>
    </Link>
  );
}
