"use client";
import { useState, useCallback } from "react";

export function useGeolocation() {
  const [state, setState] = useState<{ latitude: number | null; longitude: number | null; error: string | null; loading: boolean }>({ latitude: null, longitude: null, error: null, loading: false });
  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) { setState(p => ({ ...p, error: "Not supported" })); return; }
    setState(p => ({ ...p, loading: true, error: null }));
    navigator.geolocation.getCurrentPosition(
      (pos) => setState({ latitude: pos.coords.latitude, longitude: pos.coords.longitude, error: null, loading: false }),
      (err) => setState(p => ({ ...p, error: err.message, loading: false })),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);
  return { ...state, requestLocation };
}
