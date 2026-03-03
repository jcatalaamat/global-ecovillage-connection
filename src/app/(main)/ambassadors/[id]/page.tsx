import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, MapPin, Mail } from "lucide-react";
import Link from "next/link";
import type { Ambassador } from "@/types";

export default async function AmbassadorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("ambassadors").select("*, profiles(name, avatar_url, bio, country), villages(name, slug, country, region)").eq("id", id).single();
  const ambassador = data as unknown as Ambassador | null;
  if (!ambassador) notFound();

  return (
    <Container className="py-12 max-w-3xl">
      <Link href="/ambassadors" className="inline-flex items-center gap-2 text-muted hover:text-charcoal mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to ambassadors
      </Link>
      <div className="bg-white rounded-xl border border-border p-8">
        <div className="flex items-start gap-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-sage/30 flex items-center justify-center text-2xl font-serif text-leaf shrink-0">
            {(ambassador as any).profiles?.name?.[0] || "A"}
          </div>
          <div>
            <h1 className="font-serif text-3xl text-charcoal mb-1">{(ambassador as any).profiles?.name || "Ambassador"}</h1>
            {(ambassador as any).profiles?.country && (
              <p className="flex items-center gap-1 text-muted"><MapPin className="w-4 h-4" /> {(ambassador as any).profiles.country}</p>
            )}
            <div className="flex gap-2 mt-2">
              <Badge>Ambassador</Badge>
              {ambassador.is_verified && <Badge variant="earth">Verified</Badge>}
            </div>
          </div>
        </div>
        {(ambassador as any).profiles?.bio && (
          <div className="mb-6">
            <h2 className="font-serif text-xl text-charcoal mb-2">About</h2>
            <p className="text-gray-600 leading-relaxed">{(ambassador as any).profiles.bio}</p>
          </div>
        )}
        {ambassador.specialties && ambassador.specialties.length > 0 && (
          <div className="mb-6">
            <h2 className="font-serif text-xl text-charcoal mb-2">Specialties</h2>
            <div className="flex flex-wrap gap-2">
              {ambassador.specialties.map((s: string) => <Badge key={s} variant="outline">{s}</Badge>)}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
