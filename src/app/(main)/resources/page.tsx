import { Container } from "@/components/layout/Container";
import { ResourceCard } from "@/components/resources/ResourceCard";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import type { Resource } from "@/types";

export default async function ResourcesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("resources").select("*, profiles(name, avatar_url)").eq("is_active", true).order("created_at", { ascending: false });
  const resources = (data || []) as unknown as Resource[];

  return (
    <Container className="py-12">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl text-charcoal mb-2">Resource Sharing</h1>
          <p className="text-muted">Offer and request resources within the eco-village network.</p>
        </div>
      </div>
      {resources.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
        </div>
      ) : (
        <p className="text-muted text-center py-12">No resources shared yet.</p>
      )}
    </Container>
  );
}
