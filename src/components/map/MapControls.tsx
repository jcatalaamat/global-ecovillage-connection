"use client";

import { useMap } from "react-leaflet";
import { LocateFixed, ZoomIn, ZoomOut } from "lucide-react";

export function MapControls() {
  const map = useMap();
  const btnClass = "flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-border shadow-md text-gray-600 transition-colors hover:text-leaf hover:bg-gray-50";

  return (
    <div className="absolute top-3 right-3 z-[1000] flex flex-col gap-1.5">
      <button onClick={() => map.zoomIn()} className={btnClass} aria-label="Zoom in"><ZoomIn className="h-4 w-4" /></button>
      <button onClick={() => map.zoomOut()} className={btnClass} aria-label="Zoom out"><ZoomOut className="h-4 w-4" /></button>
      <button onClick={() => map.locate({ setView: true, maxZoom: 10 })} className={btnClass} aria-label="Find my location"><LocateFixed className="h-4 w-4" /></button>
    </div>
  );
}
