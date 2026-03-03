"use client";
import { MapContainer, TileLayer, Polyline, Popup } from "react-leaflet";
import type { TravelRoute } from "@/types";
import "leaflet/dist/leaflet.css";

interface Props {
  routes: TravelRoute[];
}

export default function RouteMapClient({ routes }: Props) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="h-[400px] w-full rounded-xl"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {routes.map((route) => {
        if (!route.waypoints || route.waypoints.length < 2) return null;
        const positions = route.waypoints.map((wp: any) => [wp.latitude, wp.longitude] as [number, number]);
        return (
          <Polyline key={route.id} positions={positions} color="#2D6A4F" weight={3} opacity={0.8}>
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-sm">{route.name}</h3>
                <p className="text-xs text-gray-500">{route.description}</p>
              </div>
            </Popup>
          </Polyline>
        );
      })}
    </MapContainer>
  );
}
