import { Utensils, Home, Clock } from "lucide-react";
import type { VolunteerOpportunity } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { volunteerTypes } from "@/lib/constants";

export function VolunteerCard({ opportunity }: { opportunity: VolunteerOpportunity }) {
  const typeLabel = volunteerTypes.find((t) => t.value === opportunity.type)?.label ?? opportunity.type;
  const duration = opportunity.duration_min_weeks && opportunity.duration_max_weeks
    ? `${opportunity.duration_min_weeks}–${opportunity.duration_max_weeks} weeks`
    : opportunity.duration_min_weeks ? `Min ${opportunity.duration_min_weeks} weeks` : "Flexible";
  return (
    <Card>
      <CardContent className="pt-5">
        <Badge variant="earth" className="mb-2">{typeLabel}</Badge>
        <h3 className="font-serif text-lg text-charcoal mb-1">{opportunity.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{opportunity.description}</p>
        <div className="flex flex-wrap gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {duration}</span>
          {opportunity.includes_food && <span className="flex items-center gap-1"><Utensils className="h-3.5 w-3.5" /> Food included</span>}
          {opportunity.includes_accommodation && <span className="flex items-center gap-1"><Home className="h-3.5 w-3.5" /> Accommodation</span>}
        </div>
        {opportunity.skills_needed && opportunity.skills_needed.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">{opportunity.skills_needed.map((s) => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}</div>
        )}
      </CardContent>
    </Card>
  );
}
