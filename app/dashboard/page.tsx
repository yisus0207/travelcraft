'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreateTripModal } from '@/components/dashboard/create-trip-modal';

interface Trip {
  id: string;
  name: string;
  country: string;
  city: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  currency: string;
  color: string;
  coverImage?: string;
  lat?: number;
  lng?: number;
}

const DEFAULT_TRIPS: Trip[] = [
  {
    id: 'eje-cafetero-2026',
    name: 'Eje Cafetero 3N/4D',
    country: 'Colombia',
    city: 'Armenia',
    startDate: '2026-08-16',
    endDate: '2026-08-19',
    travelers: 1,
    budget: 1320000,
    currency: 'COP',
    color: '#16a34a',
    lat: 4.535,
    lng: -75.6757,
  },
  {
    id: 'kioto-2026',
    name: 'Escapada Cultural a Kioto',
    country: 'Japón',
    city: 'Kioto',
    startDate: '2026-10-10',
    endDate: '2026-10-14',
    travelers: 2,
    budget: 2500,
    currency: 'USD',
    color: '#2563eb',
    lat: 35.0116,
    lng: 135.7681,
  },
  {
    id: 'roma-2026',
    name: 'Exploración Histórica',
    country: 'Italia',
    city: 'Roma',
    startDate: '2026-12-05',
    endDate: '2026-12-12',
    travelers: 4,
    budget: 3200,
    currency: 'USD',
    color: '#dc2626',
    lat: 41.9028,
    lng: 12.4964,
  },
];

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  } catch { return dateStr; }
}

function formatBudget(amount: number, currency: string) {
  try {
    return amount.toLocaleString('es-CO', { style: 'currency', currency, maximumFractionDigits: 0 });
  } catch { return `${amount} ${currency}`; }
}

function getDaysUntil(dateStr: string) {
  const diff = Math.ceil((new Date(dateStr + 'T00:00:00').getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return 'Finalizado';
  if (diff === 0) return 'Hoy';
  return `En ${diff} días`;
}

export default function DashboardPage() {
  const router = useRouter();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('travelcraft_trips');
    if (saved) {
      try {
        const parsed: Trip[] = JSON.parse(saved);
        // Ensure default trips exist
        const ids = parsed.map(t => t.id);
        const missing = DEFAULT_TRIPS.filter(dt => !ids.includes(dt.id));
        const merged = [...missing, ...parsed];
        setTrips(merged);
        if (missing.length > 0) {
          localStorage.setItem('travelcraft_trips', JSON.stringify(merged));
        }
      } catch {
        setTrips(DEFAULT_TRIPS);
        localStorage.setItem('travelcraft_trips', JSON.stringify(DEFAULT_TRIPS));
      }
    } else {
      setTrips(DEFAULT_TRIPS);
      localStorage.setItem('travelcraft_trips', JSON.stringify(DEFAULT_TRIPS));
    }
  }, []);

  const handleCreate = (newTrip: any) => {
    const trip: Trip = {
      ...newTrip,
      lat: newTrip.lat || 0,
      lng: newTrip.lng || 0,
    };
    const updated = [trip, ...trips];
    setTrips(updated);
    localStorage.setItem('travelcraft_trips', JSON.stringify(updated));
    setModalOpen(false);
    router.push(`/dashboard/trips/${trip.id}`);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = trips.filter(t => t.id !== id);
    setTrips(updated);
    localStorage.setItem('travelcraft_trips', JSON.stringify(updated));
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Mis Viajes</h1>
          <p className="text-[13px] text-muted-foreground mt-0.5">{trips.length} itinerarios planificados</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-[13px] font-medium hover:opacity-90 transition-opacity"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nuevo viaje
        </button>
      </div>

      {/* Trips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {trips.map((trip) => (
          <div
            key={trip.id}
            onClick={() => router.push(`/dashboard/trips/${trip.id}`)}
            className="group relative border border-border rounded-lg bg-surface p-5 cursor-pointer transition-all duration-150 hover:border-accent/30 hover:shadow-sm"
          >
            {/* Delete button */}
            <button
              onClick={(e) => handleDelete(e, trip.id)}
              className="absolute top-3 right-3 p-1 rounded text-muted-foreground/0 group-hover:text-muted-foreground hover:text-danger hover:bg-danger/10 transition-all"
              aria-label="Eliminar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Color dot + Country badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: trip.color }} />
              <span className="text-[11px] font-medium text-muted-foreground bg-surface-secondary px-2 py-0.5 rounded">
                {trip.city}{trip.country ? `, ${trip.country}` : ''}
              </span>
              <span className="text-[11px] text-muted-foreground ml-auto">{getDaysUntil(trip.startDate)}</span>
            </div>

            {/* Title */}
            <h3 className="text-[15px] font-semibold text-foreground leading-snug mb-3 group-hover:text-accent transition-colors pr-6">
              {trip.name}
            </h3>

            {/* Meta */}
            <div className="flex items-center justify-between text-[12px] text-muted-foreground pt-3 border-t border-border">
              <span>{formatDate(trip.startDate)} – {formatDate(trip.endDate)}</span>
              <span className="font-medium text-foreground">{formatBudget(trip.budget, trip.currency)}</span>
            </div>
          </div>
        ))}

        {/* Create new card */}
        <div
          onClick={() => setModalOpen(true)}
          className="border border-dashed border-border rounded-lg p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:border-accent/40 hover:bg-surface-secondary/50 transition-all min-h-[160px]"
        >
          <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <span className="text-[13px] font-medium text-foreground">Crear itinerario</span>
          <span className="text-[11px] text-muted-foreground mt-1">Planifica tu próximo destino</span>
        </div>
      </div>

      <CreateTripModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  );
}
