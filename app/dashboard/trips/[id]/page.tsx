'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// ---------------------------------------------------------------------------
// TYPES
// ---------------------------------------------------------------------------
interface Activity {
  id: string; time: string; title: string; location: string;
  cost: number; currency: string; status: 'PENDING' | 'VISITED' | 'CANCELLED';
  lat: number; lng: number;
}
interface Hotel { name: string; address: string; checkIn: string; checkOut: string; resCode: string; notes: string; }
interface Transport { type: string; carrier: string; number: string; from: string; to: string; departure: string; arrival: string; }
interface Expense { category: string; amount: number; description: string; currency: string; }

function fmt(n: number, c: string) {
  try { return n.toLocaleString('es-CO', { style: 'currency', currency: c, maximumFractionDigits: 0 }); }
  catch { return `${n} ${c}`; }
}

// ---------------------------------------------------------------------------
// TRIP DATA BY ID
// ---------------------------------------------------------------------------
const TRIP_DATA: Record<string, {
  name: string; currency: string;
  activities: Activity[]; hotel: Hotel; transports: Transport[]; expenses: Expense[];
}> = {
  'eje-cafetero-2026': {
    name: 'Eje Cafetero 3N/4D',
    currency: 'COP',
    activities: [
      { id: 'c1', time: '04:30', title: 'Salida terrestre Medellín', location: 'Terminal del Norte', cost: 0, currency: 'COP', status: 'VISITED', lat: 6.2625, lng: -75.5683 },
      { id: 'c2', time: '09:30', title: 'Termales Santa Rosa', location: 'Santa Rosa de Cabal', cost: 0, currency: 'COP', status: 'VISITED', lat: 4.8624, lng: -75.5456 },
      { id: 'c3', time: '14:30', title: 'Filandia y Mirador Encanto', location: 'Filandia, Quindío', cost: 15000, currency: 'COP', status: 'VISITED', lat: 4.6738, lng: -75.6601 },
      { id: 'c4', time: '09:30', title: 'Parque del Café', location: 'Montenegro, Quindío', cost: 0, currency: 'COP', status: 'PENDING', lat: 4.5409, lng: -75.7711 },
      { id: 'c5', time: '09:30', title: 'PANACA', location: 'Quimbaya, Quindío', cost: 0, currency: 'COP', status: 'PENDING', lat: 4.6247, lng: -75.7891 },
      { id: 'c6', time: '09:00', title: 'Salento y Valle del Cocora', location: 'Valle del Cocora', cost: 0, currency: 'COP', status: 'PENDING', lat: 4.6358, lng: -75.4851 },
    ],
    hotel: { name: 'Hotel Campestre Hacienda Combia', address: 'Km 4 Vía al Edén, Armenia', checkIn: '2026-08-16 15:00', checkOut: '2026-08-19 11:00', resCode: 'CO-7763-AX', notes: 'Incluye desayuno y cena.' },
    transports: [{ type: 'BUS', carrier: 'Cibeles Tours', number: 'MEGA-2026', from: 'Medellín', to: 'Armenia', departure: '08-16 04:30', arrival: '08-16 10:30' }],
    expenses: [
      { category: 'Hospedaje', amount: 600000, description: 'Hacienda Combia 3N', currency: 'COP' },
      { category: 'Transporte', amount: 250000, description: 'Bus Medellín-Armenia', currency: 'COP' },
      { category: 'Actividades', amount: 340000, description: 'Parques y Termales', currency: 'COP' },
      { category: 'Comida', amount: 130000, description: 'Almuerzos y snacks', currency: 'COP' },
    ],
  },
  'kioto-2026': {
    name: 'Escapada Cultural a Kioto',
    currency: 'USD',
    activities: [
      { id: 'k1', time: '09:00', title: 'Salida del Hotel & Café', location: 'Hotel Gracery Kyoto', cost: 12, currency: 'USD', status: 'VISITED', lat: 35.0084, lng: 135.7684 },
      { id: 'k2', time: '11:00', title: 'Templo Kinkaku-ji', location: 'Kinkakujicho, Kita Ward', cost: 40, currency: 'USD', status: 'VISITED', lat: 35.0394, lng: 135.7292 },
      { id: 'k3', time: '13:00', title: 'Almuerzo Ramen', location: 'Menbaka Fire Ramen', cost: 35, currency: 'USD', status: 'VISITED', lat: 35.0211, lng: 135.7444 },
      { id: 'k4', time: '15:00', title: 'Bosque Arashiyama', location: 'Arashiyama, Ukyo Ward', cost: 0, currency: 'USD', status: 'PENDING', lat: 35.0158, lng: 135.6715 },
      { id: 'k5', time: '17:00', title: 'Cena en Gion', location: 'Gionmachi Minamigawa', cost: 95, currency: 'USD', status: 'PENDING', lat: 35.0037, lng: 135.7782 },
    ],
    hotel: { name: 'Hotel Gracery Kyoto Sanjo', address: '1-10 Kawaramachi, Kyoto', checkIn: '2026-10-10 15:00', checkOut: '2026-10-14 11:00', resCode: 'GR-9843-KY', notes: 'Vista al río, desayuno incluido.' },
    transports: [
      { type: 'Vuelo', carrier: 'Japan Airlines', number: 'JL073', from: 'HND (Tokyo)', to: 'KIX (Osaka)', departure: '10-10 08:30', arrival: '10-10 09:45' },
      { type: 'Tren', carrier: 'Shinkansen', number: 'Nozomi 115', from: 'Shin-Osaka', to: 'Kyoto Station', departure: '10-10 11:15', arrival: '10-10 11:30' },
    ],
    expenses: [
      { category: 'Hospedaje', amount: 480, description: 'Hotel 4 noches', currency: 'USD' },
      { category: 'Transporte', amount: 150, description: 'Tren Bala', currency: 'USD' },
      { category: 'Comida', amount: 65, description: 'Cena en Gion', currency: 'USD' },
      { category: 'Actividades', amount: 40, description: 'Templo Kinkaku-ji', currency: 'USD' },
    ],
  },
};

// ---------------------------------------------------------------------------
// COMPONENT
// ---------------------------------------------------------------------------
export default function TripWorkspace() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.id as string;

  // Load trip data
  const tripData = TRIP_DATA[tripId];
  const fallbackName = tripId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  const [tripName, setTripName] = useState(tripData?.name || fallbackName);
  const [activities, setActivities] = useState<Activity[]>(tripData?.activities || []);
  const [hotel] = useState<Hotel>(tripData?.hotel || { name: '', address: '', checkIn: '', checkOut: '', resCode: '', notes: '' });
  const [transports] = useState<Transport[]>(tripData?.transports || []);
  const [expenses] = useState<Expense[]>(tripData?.expenses || []);
  const tripCurrency = tripData?.currency || 'USD';

  const [activeTab, setActiveTab] = useState<'hotel' | 'transport' | 'budget' | 'ai'>('hotel');
  const [mobileView, setMobileView] = useState<'itinerary' | 'map' | 'details'>('itinerary');
  const [isMobile, setIsMobile] = useState(false);
  const [transportMode, setTransportMode] = useState<'driving' | 'walking' | 'cycling'>('driving');
  const [realDistance, setRealDistance] = useState('Calculando...');
  const [realDuration, setRealDuration] = useState('...');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiChat, setAiChat] = useState([{ sender: 'ai' as const, text: 'Hola, soy tu asistente. Escribe "optimizar ruta" para reordenar geográficamente tus paradas.' }]);

  // Drag state
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  // Window resize hook
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load trip name from localStorage for custom trips
  useEffect(() => {
    if (tripData) return;
    const saved = localStorage.getItem('travelcraft_trips');
    if (saved) {
      try {
        const list = JSON.parse(saved);
        const match = list.find((t: any) => t.id === tripId);
        if (match) setTripName(match.name);
      } catch {}
    }
  }, [tripId]);

  // ─── MAP ───
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const routeLayer = useRef<any>(null);
  const markers = useRef<any[]>([]);
  const activeTripRef = useRef(tripId);
  activeTripRef.current = tripId;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css'; link.rel = 'stylesheet';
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

      const first = activities[0];
      const center: [number, number] = first ? [first.lat, first.lng] : [4.535, -75.675];
      const map = L.map(mapRef.current, {
        zoomControl: false,
        minZoom: 2,
        maxBounds: [
          [-85, -180],
          [85, 180]
        ],
        maxBoundsViscosity: 1.0
      }).setView(center, activities.length > 0 ? 10 : 6);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OSM' }).addTo(map);
      mapInstance.current = map;
      syncMap();
    };

    if (!(window as any).L) {
      const s = document.createElement('script');
      s.id = 'leaflet-js'; s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.onload = init; document.body.appendChild(s);
    } else { init(); }

    return () => { if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; } };
  }, [tripId, isMobile]);

  // Invalidate size when mobile tab changes to map
  useEffect(() => {
    if (isMobile && mobileView === 'map' && mapInstance.current) {
      setTimeout(() => {
        try {
          mapInstance.current.invalidateSize();
          syncMap();
        } catch {}
      }, 100);
    }
  }, [mobileView, isMobile]);

  useEffect(() => { syncMap(); }, [activities, transportMode]);

  const syncMap = async () => {
    const L = (window as any).L;
    const map = mapInstance.current;
    if (!L || !map) return;

    markers.current.forEach(m => m.remove());
    markers.current = [];
    if (routeLayer.current) { routeLayer.current.remove(); routeLayer.current = null; }

    const pts = activities.filter(a => a.status !== 'CANCELLED');
    if (pts.length === 0) return;

    pts.forEach((a, i) => {
      const m = L.marker([a.lat, a.lng]).addTo(map).bindPopup(`<strong>${i + 1}. ${a.title}</strong><br/><span style="color:#737373;font-size:12px">${a.location}</span>`);
      markers.current.push(m);
    });

    // Invalidate size before checking bounds to ensure Leaflet is aware of correct size
    try { map.invalidateSize(); } catch {}

    const bounds = pts.map(a => [a.lat, a.lng] as [number, number]);
    try {
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [40, 40] });
      }
    } catch {}

    if (pts.length < 2) { setRealDistance('—'); setRealDuration('—'); return; }

    const coords = pts.map(a => `${a.lng},${a.lat}`).join(';');
    const profile = transportMode === 'walking' ? 'foot' : transportMode === 'cycling' ? 'bike' : 'driving';

    try {
      setRealDistance('...'); setRealDuration('...');
      const res = await fetch(`https://router.project-osrm.org/route/v1/${profile}/${coords}?overview=full&geometries=geojson`);
      const data = await res.json();
      if (activeTripRef.current !== tripId) return;

      if (data.routes?.[0]) {
        const r = data.routes[0];
        routeLayer.current = L.geoJSON(r.geometry, {
          style: { color: '#2563eb', weight: 3, opacity: 0.7, dashArray: transportMode === 'walking' ? '5,8' : undefined },
        }).addTo(map);
        try {
          map.fitBounds(routeLayer.current.getBounds(), { padding: [40, 40] });
        } catch {}
        const km = (r.distance / 1000).toFixed(1);
        const mins = Math.round(r.duration / 60);
        setRealDistance(`${km} km`);
        setRealDuration(mins > 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} min`);
      } else {
        routeLayer.current = L.polyline(bounds, { color: '#dc2626', weight: 2 }).addTo(map);
        setRealDistance('Fallback'); setRealDuration('—');
      }
    } catch {
      routeLayer.current = L.polyline(bounds, { color: '#dc2626', weight: 2 }).addTo(map);
      setRealDistance('Error'); setRealDuration('—');
    }
  };

  // ─── DRAG & DROP ───
  const onDrop = (e: React.DragEvent, targetIdx: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === targetIdx) return;
    const list = [...activities];
    const [item] = list.splice(dragIdx, 1);
    list.splice(targetIdx, 0, item);
    const rescheduled = list.map((a, i) => ({ ...a, time: `${(8 + i * 2).toString().padStart(2, '0')}:00` }));
    setActivities(rescheduled);
    setDragIdx(null);
  };

  const toggleStatus = (id: string) => {
    setActivities(prev => prev.map(a => {
      if (a.id !== id) return a;
      const next = a.status === 'PENDING' ? 'VISITED' : a.status === 'VISITED' ? 'CANCELLED' : 'PENDING';
      return { ...a, status: next };
    }));
  };

  // ─── AI ───
  const budgetTotal = expenses.reduce((s, e) => s + e.amount, 0);
  const handleAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    const msg = aiPrompt;
    setAiChat(p => [...p, { sender: 'user', text: msg }]);
    setAiPrompt('');
    setTimeout(() => {
      let reply = `He analizado "${msg}". Revisa las notas del itinerario.`;
      if (msg.toLowerCase().includes('optimizar') || msg.toLowerCase().includes('ruta')) {
        reply = 'Ruta optimizada geográficamente. Las paradas se reordenaron de oeste a este.';
        const sorted = [...activities].sort((a, b) => a.lng - b.lng);
        setActivities(sorted.map((a, i) => ({ ...a, time: `${(8 + i * 2).toString().padStart(2, '0')}:00` })));
      } else if (msg.toLowerCase().includes('gasto') || msg.toLowerCase().includes('presupuesto')) {
        reply = `Gasto total: ${fmt(budgetTotal, tripCurrency)}. La categoría más alta es Hospedaje.`;
      }
      setAiChat(p => [...p, { sender: 'ai', text: reply }]);
    }, 400);
  };

  // ─── TABS DATA ───
  const tabs = [
    { key: 'hotel' as const, label: 'Hotel' },
    { key: 'transport' as const, label: 'Transporte' },
    { key: 'budget' as const, label: 'Gastos' },
    { key: 'ai' as const, label: 'Asistente' },
  ];

  const transportModes = [
    { key: 'driving' as const, label: 'Auto' },
    { key: 'walking' as const, label: 'Caminar' },
    { key: 'cycling' as const, label: 'Bici' },
  ];

  // ─── RENDER ───
  return (
    <div className="flex flex-col h-[calc(100vh-48px)] bg-background">

      {/* Subheader */}
      <div className="h-11 border-b border-border bg-surface px-4 md:px-6 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-2 text-[13px] min-w-0">
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors shrink-0">← Viajes</Link>
          <span className="text-border">/</span>
          <span className="text-foreground font-medium truncate">{tripName}</span>
        </div>
        <div className="flex items-center bg-surface-secondary rounded-md p-0.5 gap-0.5">
          {transportModes.map(m => (
            <button
              key={m.key}
              onClick={() => setTransportMode(m.key)}
              className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors ${
                transportMode === m.key ? 'bg-surface text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── DESKTOP: 2 Column Layout ─── */}
      {!isMobile ? (
        <div className="flex-1 grid grid-cols-5 overflow-hidden min-h-0">

          {/* LEFT PANEL: Itinerary + Tabs */}
          <div className="col-span-2 border-r border-border flex flex-col min-h-0 bg-surface">

            {/* Itinerary List */}
            <div className="flex-1 overflow-y-auto scrollbar-thin">
              <div className="p-4 space-y-2">
                {activities.map((act, idx) => (
                  <div
                    key={act.id}
                    draggable
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => onDrop(e, idx)}
                    className={`flex items-start gap-3 p-3 rounded-lg border border-border cursor-grab active:cursor-grabbing hover:border-accent/30 transition-colors group ${
                      act.status === 'CANCELLED' ? 'opacity-50' : ''
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1.5 pt-0.5 shrink-0">
                      <span className="text-[11px] font-mono text-muted-foreground w-10 text-right">{act.time}</span>
                      <button
                        onClick={() => toggleStatus(act.id)}
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-[8px] transition-colors ${
                          act.status === 'VISITED' ? 'bg-success border-success text-white'
                          : act.status === 'CANCELLED' ? 'bg-danger border-danger text-white'
                          : 'border-border hover:border-accent'
                        }`}
                      >
                        {act.status === 'VISITED' && '✓'}
                        {act.status === 'CANCELLED' && '✕'}
                      </button>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-[13px] font-medium text-foreground truncate ${act.status === 'CANCELLED' ? 'line-through text-muted-foreground' : ''}`}>
                        {act.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground truncate">{act.location}</p>
                      {act.cost > 0 && (
                        <span className="inline-block mt-1 text-[10px] font-medium text-accent bg-accent-soft px-1.5 py-0.5 rounded">
                          {fmt(act.cost, act.currency)}
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground/20 group-hover:text-muted-foreground text-sm shrink-0 cursor-grab">⠿</span>
                  </div>
                ))}
                {activities.length === 0 && (
                  <div className="py-12 text-center text-[13px] text-muted-foreground">No hay actividades programadas</div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-border shrink-0">
              <div className="flex border-b border-border">
                {tabs.map(t => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={`flex-1 py-2.5 text-[12px] font-medium text-center transition-colors border-b-2 ${
                      activeTab === t.key ? 'border-accent text-accent' : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="h-56 overflow-y-auto scrollbar-thin p-4 text-[13px]">
                {activeTab === 'hotel' && hotel.name && (
                  <div className="space-y-3">
                    <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Hotel</span><p className="font-medium text-foreground">{hotel.name}</p></div>
                    <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Dirección</span><p className="text-muted-foreground">{hotel.address}</p></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Check-in</span><p className="text-foreground">{hotel.checkIn}</p></div>
                      <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Check-out</span><p className="text-foreground">{hotel.checkOut}</p></div>
                    </div>
                    <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Reserva</span><p className="font-mono text-foreground bg-surface-secondary px-2 py-1 rounded inline-block">{hotel.resCode}</p></div>
                    {hotel.notes && <div><span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium block">Notas</span><p className="text-muted-foreground">{hotel.notes}</p></div>}
                  </div>
                )}
                {activeTab === 'transport' && (
                  <div className="space-y-3">
                    {transports.map((t, i) => (
                      <div key={i} className="border border-border rounded-lg p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-accent bg-accent-soft px-1.5 py-0.5 rounded">{t.type}</span>
                          <span className="text-[12px] font-medium text-foreground">{t.carrier} {t.number}</span>
                        </div>
                        <div className="flex justify-between text-[12px]">
                          <div><span className="text-[10px] text-muted-foreground uppercase block">Desde</span><span className="font-medium text-foreground">{t.from}</span><span className="text-muted-foreground block text-[10px]">{t.departure}</span></div>
                          <span className="text-muted-foreground self-center">→</span>
                          <div className="text-right"><span className="text-[10px] text-muted-foreground uppercase block">Hacia</span><span className="font-medium text-foreground">{t.to}</span><span className="text-muted-foreground block text-[10px]">{t.arrival}</span></div>
                        </div>
                      </div>
                    ))}
                    {transports.length === 0 && <p className="text-muted-foreground text-center py-4">Sin conexiones registradas</p>}
                  </div>
                )}
                {activeTab === 'budget' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border border-border rounded-lg p-3">
                      <span className="text-muted-foreground">Total gastado</span>
                      <span className="font-semibold text-foreground">{fmt(budgetTotal, tripCurrency)}</span>
                    </div>
                    {expenses.map((exp, i) => (
                      <div key={i} className="flex items-center justify-between text-[12px]">
                        <div><span className="text-foreground font-medium">{exp.description}</span><span className="text-muted-foreground block text-[10px]">{exp.category}</span></div>
                        <span className="font-medium text-foreground tabular-nums">{fmt(exp.amount, exp.currency)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'ai' && (
                  <div className="flex flex-col h-full">
                    <div className="flex-1 space-y-2 overflow-y-auto mb-3">
                      {aiChat.map((m, i) => (
                        <div key={i} className={`max-w-[85%] p-2.5 rounded-lg text-[12px] leading-relaxed ${
                          m.sender === 'user' ? 'bg-accent text-accent-foreground ml-auto' : 'bg-surface-secondary text-foreground mr-auto'
                        }`}>{m.text}</div>
                      ))}
                    </div>
                    <form onSubmit={handleAI} className="flex gap-2">
                      <input
                        type="text" value={aiPrompt} onChange={e => setAiPrompt(e.target.value)}
                        placeholder="optimizar ruta, gasto..."
                        className="flex-1 bg-background border border-border rounded-md py-1.5 px-3 text-[12px] focus:outline-none focus:border-accent"
                      />
                      <button type="submit" className="px-3 py-1.5 bg-accent text-accent-foreground rounded-md text-[12px] font-medium">→</button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: MAP (protagonist) */}
          <div className="col-span-3 relative flex flex-col">
            <div ref={mapRef} className="flex-1" />
            {/* Route info overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-[500] bg-surface/90 backdrop-blur-sm border border-border rounded-lg px-4 py-2.5 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium block">Distancia</span>
                <span className="text-[14px] font-semibold text-foreground">{realDistance}</span>
              </div>
              <div className="h-6 border-r border-border" />
              <div className="text-right">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium block">Duración</span>
                <span className="text-[14px] font-semibold text-foreground">{realDuration}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ─── MOBILE: Tab-based layout ─── */
        <div className="flex-grow flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto scrollbar-thin relative">
            {mobileView === 'itinerary' && (
              <div className="p-4 space-y-2">
                {activities.map(act => (
                  <div key={act.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                    <span className="text-[11px] font-mono text-muted-foreground w-10 pt-0.5">{act.time}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13px] font-medium text-foreground truncate">{act.title}</h4>
                      <p className="text-[11px] text-muted-foreground truncate">{act.location}</p>
                    </div>
                    <button
                      onClick={() => toggleStatus(act.id)}
                      className={`w-5 h-5 rounded-full border-2 text-[9px] flex items-center justify-center shrink-0 ${
                        act.status === 'VISITED' ? 'bg-success border-success text-white' : 'border-border'
                      }`}
                    >{act.status === 'VISITED' ? '✓' : ''}</button>
                  </div>
                ))}
              </div>
            )}

            {/* Mobile map container — kept in DOM so Leaflet does not lose reference */}
            <div className={`absolute inset-0 z-10 ${mobileView === 'map' ? 'block' : 'hidden'}`}>
              <div ref={mapRef} className="absolute inset-0" />
              <div className="absolute bottom-3 left-3 right-3 z-[500] bg-surface/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2 flex justify-between text-[12px]">
                <div><span className="text-[9px] text-muted-foreground uppercase block">Distancia</span><span className="font-semibold text-foreground">{realDistance}</span></div>
                <div className="text-right"><span className="text-[9px] text-muted-foreground uppercase block">Duración</span><span className="font-semibold text-foreground">{realDuration}</span></div>
              </div>
            </div>

            {mobileView === 'details' && (
              <div className="p-4 space-y-4">
                <div className="flex gap-1.5 border-b border-border pb-3">
                  {tabs.map(t => (
                    <button key={t.key} onClick={() => setActiveTab(t.key)}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-medium ${activeTab === t.key ? 'bg-accent text-accent-foreground' : 'text-muted-foreground bg-surface-secondary'}`}
                    >{t.label}</button>
                  ))}
                </div>
                <div className="text-[13px]">
                  {activeTab === 'hotel' && hotel.name && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground">{hotel.name}</h4>
                      <p className="text-muted-foreground">{hotel.address}</p>
                      <p className="text-[11px] font-medium">Reserva: {hotel.resCode}</p>
                    </div>
                  )}
                  {activeTab === 'budget' && (
                    <div className="space-y-2">
                      <div className="flex justify-between p-3 bg-surface-secondary rounded-lg"><span>Total</span><span className="font-semibold">{fmt(budgetTotal, tripCurrency)}</span></div>
                      {expenses.map((e, i) => (<div key={i} className="flex justify-between text-[12px]"><span className="text-muted-foreground">{e.description}</span><span className="font-medium">{fmt(e.amount, e.currency)}</span></div>))}
                    </div>
                  )}
                  {activeTab === 'ai' && (
                    <div className="border border-border rounded-lg h-60 flex flex-col overflow-hidden">
                      <div className="flex-1 overflow-y-auto p-3 space-y-2">
                        {aiChat.map((m, i) => (<div key={i} className={`p-2 rounded-lg text-[12px] max-w-[85%] ${m.sender === 'user' ? 'bg-accent text-accent-foreground ml-auto' : 'bg-surface-secondary mr-auto'}`}>{m.text}</div>))}
                      </div>
                      <form onSubmit={handleAI} className="p-2 border-t flex gap-1.5">
                        <input type="text" value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} placeholder="Pregunta..." className="flex-1 bg-background border rounded-md py-1 px-2.5 text-[12px] focus:outline-none" />
                        <button type="submit" className="px-3 bg-accent text-accent-foreground rounded-md text-[12px]">→</button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile bottom nav */}
          <nav className="h-14 border-t border-border bg-surface flex items-center justify-around shrink-0">
            {(['itinerary', 'map', 'details'] as const).map(v => (
              <button key={v} onClick={() => setMobileView(v)}
                className={`flex flex-col items-center gap-1 py-1 px-4 text-[10px] font-medium transition-colors ${
                  mobileView === v ? 'text-accent' : 'text-muted-foreground'
                }`}
              >
                {v === 'itinerary' && <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>}
                {v === 'map' && <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" /></svg>}
                {v === 'details' && <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>}
                <span>{v === 'itinerary' ? 'Itinerario' : v === 'map' ? 'Mapa' : 'Detalles'}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
