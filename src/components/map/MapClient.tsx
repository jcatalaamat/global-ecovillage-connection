"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Village, MapBounds } from "@/types";
import { defaultMapCenter, defaultMapZoom } from "@/lib/constants";
import { VillageMarker } from "./VillageMarker";
import { MapControls } from "./MapControls";
import { BoundsWatcher } from "./BoundsWatcher";
import { createClient } from "@/lib/supabase/client";

export default function MapClient() {
  const supabase = useMemo(() => createClient(), []);
  const [villages, setVillages] = useState<Village[]>([]);

  const fetchVillages = useCallback(async (bounds: MapBounds) => {
    const { data } = await supabase
      .from("villages")
      .select("id, name, slug, short_description, type, latitude, longitude, country, region, cover_image, average_rating, review_count")
      .eq("status", "approved")
      .gte("latitude", bounds.south).lte("latitude", bounds.north)
      .gte("longitude", bounds.west).lte("longitude", bounds.east)
      .limit(200);
    if (data) setVillages(data as unknown as Village[]);
  }, [supabase]);

  useEffect(() => { fetchVillages({ north: 85, south: -85, east: 180, west: -180 }); }, [fetchVillages]);

  return (
    <MapContainer center={[defaultMapCenter.lat, defaultMapCenter.lng]} zoom={defaultMapZoom} className="h-[70vh] w-full" zoomControl={false}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapControls />
      <BoundsWatcher onBoundsChange={fetchVillages} />
      {villages.map((v) => <VillageMarker key={v.id} village={v} />)}
    </MapContainer>
  );
}
