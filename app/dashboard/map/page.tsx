'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Trip { id: string; name: string; city: string; country: string; lat?: number; lng?: number; }

export default function MapPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('travelcraft_trips');
    if (saved) {
      try { setTrips(JSON.parse(saved)); } catch {}
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || trips.length === 0) return;

    const linkId = 'leaflet-css';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId; link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const init = () => {
      const L = (window as any).L;
      if (!L || !mapRef.current || mapInstance.current) return;

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current, {
        zoomControl: false,
        minZoom: 2,
        maxBounds: [
          [-85, -180],
          [85, 180]
        ],
        maxBoundsViscosity: 1.0
      }).setView([20, 0], 2);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);
      mapInstance.current = map;
      try { map.invalidateSize(); } catch {}

      const bounds: [number, number][] = [];
      trips.forEach((t) => {
        const lat = t.lat ?? 0; const lng = t.lng ?? 0;
        if (lat === 0 && lng === 0) return;
        bounds.push([lat, lng]);
        L.marker([lat, lng]).addTo(map).bindPopup(
          `<div style="font-family:system-ui;"><strong>${t.name}</strong><br/><span style="color:#737373;font-size:12px">${t.city || ''}, ${t.country || ''}</span><br/><a href="/dashboard/trips/${t.id}" style="display:inline-block;margin-top:6px;font-size:12px;color:#2563eb;text-decoration:none;font-weight:500">Abrir planificador →</a></div>`
        );
      });
      try {
        if (bounds.length > 0) map.fitBounds(bounds, { padding: [50, 50] });
      } catch {}
    };

    if (!(window as any).L) {
      const script = document.createElement('script');
      script.id = 'leaflet-js'; script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = init; document.body.appendChild(script);
    } else { init(); }

    return () => { if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; } };
  }, [trips]);

  return (
    <div className="h-full flex flex-col">
      <div className="px-6 py-4 border-b border-border bg-surface shrink-0">
        <h1 className="text-lg font-semibold text-foreground">Mapa Global</h1>
        <p className="text-[13px] text-muted-foreground mt-0.5">Todos tus destinos en un vistazo</p>
      </div>
      <div className="flex-1 relative">
        <div ref={mapRef} className="absolute inset-0" />
      </div>
    </div>
  );
}
