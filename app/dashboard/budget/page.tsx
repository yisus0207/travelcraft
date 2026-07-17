'use client';

import React, { useState, useEffect } from 'react';

interface Trip { id: string; name: string; budget: number; currency: string; }

function fmt(n: number, c: string) {
  try { return n.toLocaleString('es-CO', { style: 'currency', currency: c, maximumFractionDigits: 0 }); }
  catch { return `${n} ${c}`; }
}

export default function BudgetPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  useEffect(() => {
    const s = localStorage.getItem('travelcraft_trips');
    if (s) { try { setTrips(JSON.parse(s)); } catch {} }
  }, []);

  // Group budgets by currency
  const byCurrency: Record<string, number> = {};
  trips.forEach(t => { byCurrency[t.currency] = (byCurrency[t.currency] || 0) + t.budget; });

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-xl font-semibold text-foreground mb-1">Presupuestos</h1>
      <p className="text-[13px] text-muted-foreground mb-8">Balance consolidado de todos tus viajes</p>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {Object.entries(byCurrency).map(([currency, total]) => (
          <div key={currency} className="border border-border rounded-lg bg-surface p-5">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{currency}</span>
            <p className="text-2xl font-semibold text-foreground mt-1">{fmt(total, currency)}</p>
          </div>
        ))}
      </div>

      {/* Per-trip breakdown */}
      <h2 className="text-[13px] font-semibold text-muted-foreground uppercase tracking-wider mb-3">Desglose por viaje</h2>
      <div className="border border-border rounded-lg bg-surface divide-y divide-border">
        {trips.map((trip) => (
          <div key={trip.id} className="flex items-center justify-between px-5 py-4">
            <span className="text-[14px] font-medium text-foreground">{trip.name}</span>
            <span className="text-[14px] font-semibold text-foreground tabular-nums">{fmt(trip.budget, trip.currency)}</span>
          </div>
        ))}
        {trips.length === 0 && (
          <div className="px-5 py-8 text-center text-[13px] text-muted-foreground">No hay viajes registrados</div>
        )}
      </div>
    </div>
  );
}
