import { MapPin } from "lucide-react";
import type { Resource } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { resourceCategories } from "@/lib/constants";
import { formatDateRelative } from "@/lib/utils/format";

export function ResourceCard({ resource }: { resource: Resource }) {
  const catLabel = resourceCategories.find((c) => c.value === resource.category)?.label ?? resource.category;
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="pt-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant={resource.type === "offering" ? "default" : "sun"}>{resource.type === "offering" ? "Offering" : "Requesting"}</Badge>
          <Badge variant="outline">{catLabel}</Badge>
        </div>
        <h3 className="font-serif text-lg text-charcoal">{resource.title}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{resource.description}</p>
        <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{resource.location}</span>
          <span>{formatDateRelative(resource.created_at)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
