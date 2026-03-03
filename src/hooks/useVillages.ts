"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import type { Village, VillageFilters, MapBounds } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { useDebounce } from "./useDebounce";

export function useVillages(initialFilters?: Partial<VillageFilters>) {
  const supabase = useMemo(() => createClient(), []);
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<VillageFilters>({
    search: "", type: "", practices: [], country: "", region: "", minRating: 0, ...initialFilters,
  });
  const debouncedSearch = useDebounce(filters.search);
  const fetchVillages = useCallback(async () => {
    setLoading(true);
    let query = supabase.from("villages").select("*").eq("status", "approved").order("created_at", { ascending: false });
    if (debouncedSearch) query = query.or(`name.ilike.%${debouncedSearch}%,country.ilike.%${debouncedSearch}%,region.ilike.%${debouncedSearch}%`);
    if (filters.type) query = query.eq("type", filters.type);
    if (filters.country) query = query.eq("country", filters.country);
    if (filters.minRating > 0) query = query.gte("average_rating", filters.minRating);
    const { data } = await query;
    if (data) setVillages(data as unknown as Village[]);
    setLoading(false);
  }, [supabase, debouncedSearch, filters.type, filters.country, filters.minRating]);
  useEffect(() => { fetchVillages(); }, [fetchVillages]);
  return { villages, loading, filters, setFilters, refetch: fetchVillages };
}
