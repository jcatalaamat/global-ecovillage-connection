"use client";
import { useState, useCallback } from "react";
import type { MapBounds } from "@/types";
import { defaultMapCenter, defaultMapZoom } from "@/lib/constants";

export function useMap() {
  const [center, setCenter] = useState<{ lat: number; lng: number }>(defaultMapCenter);
  const [zoom, setZoom] = useState<number>(defaultMapZoom);
  const [bounds, setBounds] = useState<MapBounds | null>(null);
  const flyTo = useCallback((lat: number, lng: number, zoomLevel?: number) => {
    setCenter({ lat, lng }); if (zoomLevel) setZoom(zoomLevel);
  }, []);
  return { center, zoom, bounds, setBounds, flyTo, setZoom };
}
