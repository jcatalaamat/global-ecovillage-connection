import { Container } from "@/components/layout/Container";
import { RouteCard } from "@/components/routes/RouteCard";
import { createClient } from "@/lib/supabase/server";
import type { TravelRoute } from "@/types";

export default async function RoutesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("travel_routes").select("*, profiles(name, avatar_url)").order("created_at", { ascending: false });
  const routes = (data || []) as unknown as TravelRoute[];

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Travel Routes</h1>
        <p className="text-muted">Discover curated travel routes connecting eco-villages and regenerative communities.</p>
      </div>
      {routes.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => <RouteCard key={route.id} route={route} />)}
        </div>
      ) : (
        <p className="text-muted text-center py-12">No travel routes yet. Check back soon!</p>
      )}
    </Container>
  );
}
