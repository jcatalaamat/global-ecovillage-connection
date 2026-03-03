import Link from "next/link";
import { Leaf } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-white transition-transform group-hover:scale-105">
        <Leaf className="h-5 w-5" />
      </div>
      <span className="font-serif text-lg text-charcoal hidden sm:inline">Ecovillage Connection</span>
    </Link>
  );
}
