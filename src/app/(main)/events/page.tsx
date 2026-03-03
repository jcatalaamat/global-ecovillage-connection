import { Container } from "@/components/layout/Container";
import { EventCard } from "@/components/villages/EventCard";
import { createClient } from "@/lib/supabase/server";
import type { VillageEvent } from "@/types";

export default async function EventsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("events").select("*, villages(name, slug)").gte("end_date", new Date().toISOString()).order("start_date");
  const events = (data || []) as unknown as VillageEvent[];

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Events</h1>
        <p className="text-muted">Workshops, festivals, retreats, and gatherings at eco-villages worldwide.</p>
      </div>
      {events.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      ) : (
        <p className="text-muted text-center py-12">No upcoming events at the moment.</p>
      )}
    </Container>
  );
}
