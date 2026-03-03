import type { Village } from "@/types";
import { VillageCard } from "./VillageCard";
import { Skeleton } from "@/components/ui/Skeleton";

export function VillageGrid({ villages, loading }: { villages: Village[]; loading?: boolean }) {
  if (loading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-border overflow-hidden">
          <Skeleton className="h-48 w-full rounded-none" />
          <div className="p-4 space-y-3"><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-1/2" /><Skeleton className="h-4 w-full" /></div>
        </div>
      ))}
    </div>
  );
  if (villages.length === 0) return <div className="text-center py-16"><p className="text-gray-500">No villages found matching your criteria.</p></div>;
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{villages.map((v) => <VillageCard key={v.id} village={v} />)}</div>;
}
