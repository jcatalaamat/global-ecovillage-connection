import Link from "next/link";
import { MapPin, Clock, Ruler, ArrowRight } from "lucide-react";
import type { TravelRoute } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const difficultyColors = { easy: "default", moderate: "sun", challenging: "earth" } as const;

export function RouteCard({ route }: { route: TravelRoute }) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="pt-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant={difficultyColors[route.difficulty]}>{route.difficulty}</Badge>
          <Badge variant="water">{route.transport_mode}</Badge>
        </div>
        <h3 className="font-serif text-lg text-charcoal">{route.name}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{route.description}</p>
        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
          {route.distance_km && <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" />{route.distance_km} km</span>}
          {route.duration_days && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{route.duration_days} days</span>}
          {route.villages && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{route.villages.length} stops</span>}
        </div>
        {route.villages && route.villages.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 mt-3 text-xs">
            {route.villages.map((v, i) => (<span key={v.id} className="flex items-center gap-1"><Link href={`/villages/${v.slug}`} className="text-leaf hover:underline">{v.name}</Link>{i < route.villages!.length - 1 && <ArrowRight className="h-3 w-3 text-gray-300" />}</span>))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
