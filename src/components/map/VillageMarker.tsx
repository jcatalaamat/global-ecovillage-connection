"use client";

import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { Village } from "@/types";
import { MapPopup } from "./MapPopup";

const villageIcon = new L.DivIcon({
  className: "custom-village-marker",
  html: `<svg width="28" height="38" viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 24 14 24s14-13.5 14-24C28 6.268 21.732 0 14 0z" fill="#2D6A4F"/>
    <circle cx="14" cy="14" r="6" fill="white"/>
    <circle cx="14" cy="14" r="3" fill="#2D6A4F"/>
  </svg>`,
  iconSize: [28, 38],
  iconAnchor: [14, 38],
  popupAnchor: [0, -38],
});

interface VillageMarkerProps { village: Village; }

export function VillageMarker({ village }: VillageMarkerProps) {
  return (
    <Marker position={[village.latitude, village.longitude]} icon={villageIcon}>
      <Popup closeButton={true} minWidth={260} maxWidth={280}>
        <MapPopup village={village} />
      </Popup>
    </Marker>
  );
}
