import Link from "next/link";
import Image from "next/image";
import { MapPin, Globe2, CheckCircle2 } from "lucide-react";
import type { Ambassador } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function AmbassadorCard({ ambassador }: { ambassador: Ambassador }) {
  return (
    <Link href={`/ambassadors/${ambassador.id}`}>
      <Card className="group transition-shadow hover:shadow-md">
        <CardContent className="pt-5 flex items-start gap-4">
          <div className="relative h-14 w-14 flex-shrink-0 rounded-full overflow-hidden bg-sage/10">
            {ambassador.profile?.avatar_url ? <Image src={ambassador.profile.avatar_url} alt={ambassador.profile.name} fill className="object-cover" /> : <div className="flex h-full w-full items-center justify-center font-serif text-lg text-leaf">{ambassador.profile?.name?.[0] ?? "?"}</div>}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-serif text-base text-charcoal group-hover:text-leaf transition-colors truncate">{ambassador.profile?.name}</h3>
              {ambassador.is_verified && <CheckCircle2 className="h-4 w-4 text-leaf flex-shrink-0" />}
            </div>
            {ambassador.village && <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5"><MapPin className="h-3.5 w-3.5" />{ambassador.village.name}</div>}
            <p className="text-sm text-gray-500 line-clamp-2 mt-1.5">{ambassador.bio}</p>
            {ambassador.languages.length > 0 && (
              <div className="flex items-center gap-1.5 mt-2"><Globe2 className="h-3.5 w-3.5 text-gray-400" /><div className="flex gap-1">{ambassador.languages.map((l) => <Badge key={l} variant="outline" className="text-[10px]">{l}</Badge>)}</div></div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
