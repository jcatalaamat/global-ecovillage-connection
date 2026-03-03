export type VillageStatus = "pending" | "approved" | "rejected";
export type VillageType = "ecovillage" | "intentional_community" | "permaculture_farm" | "retreat_center" | "cohousing" | "transition_town" | "off_grid" | "urban_ecovillage" | "network" | "kibbutz";
export type EventType = "workshop" | "festival" | "retreat" | "workday" | "celebration" | "open_day" | "other";
export type VolunteerType = "volunteer" | "work_exchange" | "internship" | "wwoof";
export type ResourceCategory = "tools" | "seeds" | "materials" | "knowledge" | "transport" | "food" | "other";
export type ResourceType = "offering" | "requesting";
export type TransportMode = "walking" | "cycling" | "bus" | "train" | "car" | "boat" | "mixed";
export type RouteDifficulty = "easy" | "moderate" | "challenging";

export interface Profile {
  id: string; name: string; email: string; avatar_url: string | null;
  bio: string | null; country: string | null; is_ambassador: boolean;
  created_at: string; updated_at: string;
}

export interface Village {
  id: string; slug: string; name: string; description: string; short_description?: string;
  type: string; latitude: number; longitude: number; country: string; region: string;
  address?: string | null; website: string | null; email?: string | null; contact_email?: string | null; phone?: string | null;
  founded_year: number | null; member_count: number | null; population?: number | null;
  cover_image: string | null; status: VillageStatus; average_rating: number; review_count: number;
  submitted_by: string; created_at: string; updated_at: string;
  practices?: string[]; media?: Media[];
}

export interface RegenerativePractice { id: string; name: string; category: string; icon?: string; description?: string; }
export interface VillagePractice { village_id: string; practice_id: string; }
export interface Media { id: string; village_id: string; url: string; type: "image" | "video"; caption: string | null; sort_order: number; created_at: string; }

export interface Review {
  id: string; village_id: string; user_id: string; rating: number; title: string;
  body: string; visited_at?: string | null; created_at: string; updated_at?: string; profile?: Profile;
}

export interface VillageEvent {
  id: string; village_id: string; title: string; description: string; type: string;
  start_date: string; end_date: string | null; cover_image: string | null;
  is_free?: boolean; price: string | null; max_participants?: number | null; max_attendees?: number | null;
  created_by?: string; created_at: string; village?: Village;
}

export type Event = VillageEvent;

export interface BlogPost {
  id: string; slug: string; title: string; excerpt?: string; body: string;
  cover_image: string | null; author_id?: string; author_name?: string; village_id?: string | null;
  tags: string[]; published: boolean; published_at?: string | null;
  created_at: string; updated_at: string; author?: Profile; village?: Village;
}

export interface VolunteerOpportunity {
  id: string; village_id: string; title: string; description: string; type: string;
  duration?: string; duration_min_weeks?: number | null; duration_max_weeks?: number | null;
  requirements?: string; benefits?: string; skills_needed?: string[];
  includes_food?: boolean; includes_accommodation?: boolean;
  is_active: boolean; created_at: string; village?: Village;
}

export interface Resource {
  id: string; user_id: string; village_id?: string | null; title: string; description: string;
  category: string; type: string; location?: string; is_active: boolean;
  created_at: string; profile?: Profile;
}

export interface Ambassador {
  id: string; user_id?: string; profile_id?: string; village_id: string; bio?: string;
  specialties: string[]; languages: string[]; is_verified: boolean;
  created_at: string; profile?: Profile; village?: Village;
}

export interface TravelRoute {
  id: string; name: string; description: string; difficulty: RouteDifficulty;
  transport_modes?: string[]; transport_mode?: TransportMode;
  distance_km?: number | null; duration_days: number | null;
  waypoints?: Array<{ latitude: number; longitude: number; village_id?: string }>;
  created_by: string; created_at: string; villages?: Village[];
}

export interface VillageFilters { search: string; type: string; practices: string[]; country: string; region: string; minRating: number; }
export interface MapBounds { north: number; south: number; east: number; west: number; }
export interface NavItem { label: string; href: string; }
export interface SiteConfig { name: string; description: string; url: string; }
