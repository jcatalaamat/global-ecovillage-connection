"use client";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { VillageGrid } from "@/components/villages/VillageGrid";
import { VillageFilters } from "@/components/villages/VillageFilters";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useVillages } from "@/hooks/useVillages";
import { Search, SlidersHorizontal } from "lucide-react";

export default function VillagesPage() {
  const { villages, loading, filters, setFilters } = useVillages();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <Container className="py-12">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-charcoal mb-2">Explore Eco-Villages</h1>
        <p className="text-muted">Discover regenerative communities around the world</p>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search villages, countries..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
        </Button>
      </div>

      {showFilters && (
        <div className="mb-6 p-4 bg-white rounded-xl border border-border">
          <VillageFilters filters={filters} onChange={setFilters} />
        </div>
      )}

      <VillageGrid villages={villages} loading={loading} />
    </Container>
  );
}
