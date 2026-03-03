"use client";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";
import type { TravelRoute } from "@/types";

const RouteMapClient = dynamic(() => import("./RouteMapClient"), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px] w-full rounded-xl" />,
});

interface Props {
  routes: TravelRoute[];
}

export function RouteMap({ routes }: Props) {
  return <RouteMapClient routes={routes} />;
}
