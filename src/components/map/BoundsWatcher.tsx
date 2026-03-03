"use client";

import { useMapEvents } from "react-leaflet";
import type { MapBounds } from "@/types";

interface BoundsWatcherProps { onBoundsChange: (bounds: MapBounds) => void; }

export function BoundsWatcher({ onBoundsChange }: BoundsWatcherProps) {
  useMapEvents({
    moveend: (e) => {
      const b = e.target.getBounds();
      onBoundsChange({ north: b.getNorth(), south: b.getSouth(), east: b.getEast(), west: b.getWest() });
    },
  });
  return null;
}
