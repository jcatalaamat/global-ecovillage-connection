"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Plus } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./Container";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-sand/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-sm text-gray-600 rounded-lg transition-colors hover:text-leaf hover:bg-sage/10">{item.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/submit" className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-leaf px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-leaf-light">
            <Plus className="h-4 w-4" />Add Village
          </Link>
          <Link href="/login" className="hidden md:inline-flex px-3 py-2 text-sm text-gray-600 rounded-lg transition-colors hover:text-leaf">Sign in</Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-100" aria-label="Toggle menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>
      <div className={cn("md:hidden overflow-hidden transition-all duration-300", mobileOpen ? "max-h-96" : "max-h-0")}>
        <nav className="border-t border-border bg-sand px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 text-sm text-gray-600 rounded-lg transition-colors hover:text-leaf hover:bg-sage/10">{item.label}</Link>
          ))}
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            <Link href="/submit" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-1.5 rounded-full bg-leaf px-4 py-2.5 text-sm font-medium text-white"><Plus className="h-4 w-4" />Add Village</Link>
            <Link href="/login" onClick={() => setMobileOpen(false)} className="text-center px-3 py-2.5 text-sm text-gray-600 rounded-lg hover:text-leaf">Sign in</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
