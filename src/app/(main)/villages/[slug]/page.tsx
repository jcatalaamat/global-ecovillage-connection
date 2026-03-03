import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { ReviewCard } from "@/components/villages/ReviewCard";
import { EventCard } from "@/components/villages/EventCard";
import { VolunteerCard } from "@/components/villages/VolunteerCard";
import { GalleryGrid } from "@/components/villages/GalleryGrid";
import { Button } from "@/components/ui/Button";
import { MapPin, Users, Globe, Calendar, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils/format";
import Link from "next/link";
import type { Village, Review, VillageEvent, VolunteerOpportunity, Media } from "@/types";

export default async function VillageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const [villageRes, reviewsRes, eventsRes, volunteersRes, mediaRes] = await Promise.all([
    supabase.from("villages").select("*").eq("slug", slug).eq("status", "approved").single(),
    supabase.from("reviews").select("*, profiles(name, avatar_url)").eq("village_id", slug).order("created_at", { ascending: false }),
    supabase.from("events").select("*").eq("village_id", slug).gte("end_date", new Date().toISOString()).order("start_date"),
    supabase.from("volunteer_opportunities").select("*").eq("village_id", slug).eq("is_active", true),
    supabase.from("media").select("*").eq("village_id", slug).order("sort_order"),
  ]);

  const village = villageRes.data as unknown as Village | null;
  if (!village) notFound();

  const reviews = (reviewsRes.data || []) as unknown as Review[];
  const events = (eventsRes.data || []) as unknown as VillageEvent[];
  const volunteers = (volunteersRes.data || []) as unknown as VolunteerOpportunity[];
  const media = (mediaRes.data || []) as unknown as Media[];

  return (
    <Container className="py-12">
      <Link href="/villages" className="inline-flex items-center gap-2 text-muted hover:text-charcoal mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to villages
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-serif text-4xl text-charcoal mb-2">{village.name}</h1>
            <div className="flex items-center gap-4 text-muted">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {village.region}, {village.country}</span>
              {village.founded_year && <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Est. {village.founded_year}</span>}
              {village.member_count && <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {village.member_count} members</span>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Rating value={village.average_rating || 0} readonly size="lg" />
            <span className="text-sm text-muted">({village.review_count || 0} reviews)</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <Badge variant="earth">{village.type}</Badge>
          {(village.practices || []).map((p: string) => <Badge key={p} variant="outline">{p}</Badge>)}
        </div>
      </div>

      {/* Cover Image */}
      {village.cover_image && (
        <div className="rounded-xl overflow-hidden mb-8 aspect-[21/9]">
          <img src={village.cover_image} alt={village.name} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Description */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">About</h2>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">{village.description}</p>
      </section>

      {/* Gallery */}
      {media.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Gallery</h2>
          <GalleryGrid media={media} />
        </section>
      )}

      {/* Events */}
      {events.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Upcoming Events</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </section>
      )}

      {/* Volunteer */}
      {volunteers.length > 0 && (
        <section className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Volunteer Opportunities</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {volunteers.map((v) => <VolunteerCard key={v.id} opportunity={v} />)}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Reviews</h2>
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        ) : (
          <p className="text-muted">No reviews yet. Be the first to review this village!</p>
        )}
      </section>
    </Container>
  );
}
