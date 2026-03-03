"use client";
import { Button } from "@/components/ui/Button";
import { villageTypes, regenerativePractices } from "@/lib/constants";
import type { VillageFilters } from "@/types";
import { X } from "lucide-react";

interface Props {
  filters: VillageFilters;
  onChange: (filters: VillageFilters) => void;
}

export function VillageFilters({ filters, onChange }: Props) {
  const reset = () => onChange({ search: "", type: "", practices: [], country: "", region: "", minRating: 0 });
  const hasFilters = filters.type || filters.country || filters.minRating > 0 || filters.practices.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-charcoal">Filters</h3>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={reset}>
            <X className="w-3 h-3 mr-1" /> Clear all
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">Type</label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf text-sm"
            value={filters.type}
            onChange={(e) => onChange({ ...filters, type: e.target.value })}
          >
            <option value="">All types</option>
            {villageTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">Country</label>
          <input
            type="text"
            placeholder="Filter by country..."
            className="w-full px-3 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf text-sm"
            value={filters.country}
            onChange={(e) => onChange({ ...filters, country: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">Min Rating: {filters.minRating}</label>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            className="w-full accent-leaf"
            value={filters.minRating}
            onChange={(e) => onChange({ ...filters, minRating: parseInt(e.target.value) })}
          />
        </div>
      </div>
    </div>
  );
}
