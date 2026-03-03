import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import type { Event } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils/format";
import { eventTypes } from "@/lib/constants";

export function EventCard({ event, showVillage = false }: { event: Event; showVillage?: boolean }) {
  const typeLabel = eventTypes.find((t) => t.value === event.type)?.label ?? event.type;
  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardContent className="pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="water">{typeLabel}</Badge>
              {event.is_free ? <Badge variant="default">Free</Badge> : event.price && <Badge variant="sun">{event.price}</Badge>}
            </div>
            <h3 className="font-serif text-lg text-charcoal group-hover:text-leaf transition-colors">{event.title}</h3>
            <div className="flex items-center gap-1 text-sm text-gray-500 mt-1"><Calendar className="h-3.5 w-3.5" />{formatDate(event.start_date)}{event.end_date && ` – ${formatDate(event.end_date)}`}</div>
            {showVillage && event.village && <Link href={`/villages/${event.village.slug}`} className="flex items-center gap-1 text-sm text-leaf mt-1 hover:underline"><MapPin className="h-3.5 w-3.5" />{event.village.name}</Link>}
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">{event.description}</p>
          </div>
          <div className="flex-shrink-0 flex flex-col items-center rounded-lg bg-sage/10 px-3 py-2 text-center">
            <span className="text-xs font-medium text-leaf uppercase">{new Date(event.start_date).toLocaleDateString("en", { month: "short" })}</span>
            <span className="font-serif text-xl text-charcoal">{new Date(event.start_date).getDate()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
