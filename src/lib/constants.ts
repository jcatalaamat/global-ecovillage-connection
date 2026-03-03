import type { NavItem, SiteConfig, RegenerativePractice } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Global Ecovillage Connection",
  description: "Discover eco-villages and regenerative communities worldwide.",
  url: "https://ecovillageconnection.org",
};

export const navItems: NavItem[] = [
  { label: "Map", href: "/" },
  { label: "Villages", href: "/villages" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
  { label: "Routes", href: "/routes" },
  { label: "Resources", href: "/resources" },
  { label: "Ambassadors", href: "/ambassadors" },
];

export const villageTypes = [
  { value: "ecovillage", label: "Ecovillage" },
  { value: "intentional_community", label: "Intentional Community" },
  { value: "permaculture_farm", label: "Permaculture Farm" },
  { value: "retreat_center", label: "Retreat Center" },
  { value: "cohousing", label: "Cohousing" },
  { value: "transition_town", label: "Transition Town" },
  { value: "off_grid", label: "Off-Grid Community" },
] as const;

export const practiceCategories = ["Food & Agriculture","Natural Building","Water Systems","Energy","Social & Governance","Education"] as const;

export const regenerativePractices: Omit<RegenerativePractice, "id">[] = [
  { name: "Food Forest", category: "Food & Agriculture", icon: "trees" },
  { name: "Permaculture", category: "Food & Agriculture", icon: "sprout" },
  { name: "Organic Farming", category: "Food & Agriculture", icon: "wheat" },
  { name: "Seed Saving", category: "Food & Agriculture", icon: "bean" },
  { name: "Composting", category: "Food & Agriculture", icon: "recycle" },
  { name: "Aquaponics", category: "Food & Agriculture", icon: "fish" },
  { name: "Cob Building", category: "Natural Building", icon: "home" },
  { name: "Earthship", category: "Natural Building", icon: "house" },
  { name: "Bamboo Construction", category: "Natural Building", icon: "fence" },
  { name: "Straw Bale", category: "Natural Building", icon: "warehouse" },
  { name: "Rainwater Harvesting", category: "Water Systems", icon: "cloud-rain" },
  { name: "Greywater Recycling", category: "Water Systems", icon: "droplets" },
  { name: "Constructed Wetlands", category: "Water Systems", icon: "waves" },
  { name: "Spring Protection", category: "Water Systems", icon: "mountain" },
  { name: "Solar Power", category: "Energy", icon: "sun" },
  { name: "Wind Energy", category: "Energy", icon: "wind" },
  { name: "Biogas", category: "Energy", icon: "flame" },
  { name: "Micro-hydro", category: "Energy", icon: "zap" },
  { name: "Consensus Decision-Making", category: "Social & Governance", icon: "users" },
  { name: "Gift Economy", category: "Social & Governance", icon: "heart" },
  { name: "Conflict Resolution", category: "Social & Governance", icon: "handshake" },
  { name: "Community Currency", category: "Social & Governance", icon: "coins" },
  { name: "Waldorf Education", category: "Education", icon: "book-open" },
  { name: "Unschooling", category: "Education", icon: "graduation-cap" },
];

export const eventTypes = [
  { value: "workshop", label: "Workshop" },{ value: "festival", label: "Festival" },
  { value: "retreat", label: "Retreat" },{ value: "workday", label: "Work Day" },
  { value: "celebration", label: "Celebration" },{ value: "open_day", label: "Open Day" },
  { value: "other", label: "Other" },
] as const;

export const volunteerTypes = [
  { value: "volunteer", label: "Volunteer" },{ value: "work_exchange", label: "Work Exchange" },
  { value: "internship", label: "Internship" },{ value: "wwoof", label: "WWOOF" },
] as const;

export const resourceCategories = [
  { value: "tools", label: "Tools" },{ value: "seeds", label: "Seeds & Plants" },
  { value: "materials", label: "Building Materials" },{ value: "knowledge", label: "Knowledge & Skills" },
  { value: "transport", label: "Transport" },{ value: "food", label: "Food" },
  { value: "other", label: "Other" },
] as const;

export const defaultMapCenter = { lat: 20, lng: 0 } as const;
export const defaultMapZoom = 3 as const;
