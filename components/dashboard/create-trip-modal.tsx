'use client';

import React, { useState } from 'react';

interface CreateTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (tripData: any) => void;
}

export function CreateTripModal({ isOpen, onClose, onCreate }: CreateTripModalProps) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [budget, setBudget] = useState(1000);
  const [currency, setCurrency] = useState('COP');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substring(2, 9);
    onCreate({
      id,
      name: name || `Viaje a ${city || country}`,
      country, city, startDate, endDate, travelers, budget, currency,
      color: '#2563eb',
    });
    // Reset
    setName(''); setCountry(''); setCity('');
    setStartDate(''); setEndDate('');
    setTravelers(1); setBudget(1000);
  };

  const inputClass = "w-full bg-background border border-border rounded-lg py-2 px-3 text-[13px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";
  const labelClass = "text-[12px] font-medium text-foreground block mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/40" />

      <div className="relative w-full max-w-md bg-surface border border-border rounded-lg p-6 shadow-lg z-10 max-h-[85vh] overflow-y-auto animate-fade-in">
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground rounded hover:bg-surface-secondary" aria-label="Cerrar">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-lg font-semibold text-foreground mb-1">Nuevo viaje</h2>
        <p className="text-[13px] text-muted-foreground mb-6">Configura los detalles de tu próximo destino.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Nombre del viaje</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Eje Cafetero 2026" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>País</label>
              <input type="text" value={country} onChange={e => setCountry(e.target.value)} placeholder="Colombia" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Ciudad</label>
              <input type="text" value={city} onChange={e => setCity(e.target.value)} placeholder="Armenia" className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Fecha inicio</label>
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Fecha fin</label>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>Viajeros</label>
              <input type="number" min={1} max={20} value={travelers} onChange={e => setTravelers(+e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Presupuesto</label>
              <input type="number" min={0} value={budget} onChange={e => setBudget(+e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Moneda</label>
              <select value={currency} onChange={e => setCurrency(e.target.value)} className={inputClass}>
                <option value="COP">COP</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="MXN">MXN</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-border text-[13px] font-medium text-foreground hover:bg-surface-secondary transition-colors">
              Cancelar
            </button>
            <button type="submit" className="flex-1 py-2.5 rounded-lg bg-accent text-accent-foreground text-[13px] font-medium hover:opacity-90 transition-opacity">
              Crear viaje
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
