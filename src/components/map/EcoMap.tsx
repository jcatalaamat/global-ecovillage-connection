"use client";

import dynamic from "next/dynamic";

const MapClient = dynamic(() => import("./MapClient"), {
  ssr: false,
  loading: () => <div className="h-[70vh] w-full animate-pulse rounded-2xl bg-gray-200 flex items-center justify-center"><p className="text-gray-400 text-sm">Loading map...</p></div>,
});

export default function EcoMap({ className }: { className?: string }) {
  return <div className={className}><MapClient /></div>;
}
