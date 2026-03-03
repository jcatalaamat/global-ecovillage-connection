import { Container } from "@/components/layout/Container";
import { AmbassadorCard } from "@/components/ambassadors/AmbassadorCard";
import { createClient } from "@/lib/supabase/server";
import type { Ambassador } from "@/types";

export default async function AmbassadorsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("ambassadors").select("*, profiles(name, avatar_url, bio, country), villages(name, slug)").eq("is_verified", true).order("created_at", { ascending: false });
  const ambassadors = (data || []) as unknown as Ambassador[];

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Ambassadors & Hosts</h1>
        <p className="text-muted">Meet the verified hosts and ambassadors representing eco-village communities.</p>
      </div>
      {ambassadors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ambassadors.map((a) => <AmbassadorCard key={a.id} ambassador={a} />)}
        </div>
      ) : (
        <p className="text-muted text-center py-12">No ambassadors yet.</p>
      )}
    </Container>
  );
}
