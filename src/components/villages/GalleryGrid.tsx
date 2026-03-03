"use client";
import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Media } from "@/types";

export function GalleryGrid({ media }: { media: Media[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const images = media.filter((m) => m.type === "image");
  if (images.length === 0) return null;
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {images.map((img, i) => (
          <button key={img.id} onClick={() => setLightboxIndex(i)} className="relative aspect-[4/3] overflow-hidden rounded-lg group">
            <Image src={img.url} alt={img.caption ?? "Gallery image"} fill className="object-cover transition-transform group-hover:scale-105" />
          </button>
        ))}
      </div>
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90" onClick={() => setLightboxIndex(null)}>
          <button onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 text-white/80 hover:text-white"><X className="h-6 w-6" /></button>
          {lightboxIndex > 0 && <button onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }} className="absolute left-4 text-white/80 hover:text-white"><ChevronLeft className="h-8 w-8" /></button>}
          <div className="relative max-h-[85vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[lightboxIndex].url} alt={images[lightboxIndex].caption ?? ""} width={1200} height={800} className="max-h-[85vh] w-auto object-contain" />
          </div>
          {lightboxIndex < images.length - 1 && <button onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }} className="absolute right-4 text-white/80 hover:text-white"><ChevronRight className="h-8 w-8" /></button>}
        </div>
      )}
    </>
  );
}
