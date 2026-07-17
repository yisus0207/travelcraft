'use client';

import React, { useState } from 'react';

export default function SettingsPage() {
  const [currency, setCurrency] = useState('COP');
  const [lang, setLang] = useState('es');
  const [notifs, setNotifs] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 md:p-8 max-w-xl mx-auto animate-fade-in">
      <h1 className="text-xl font-semibold text-foreground mb-1">Configuración</h1>
      <p className="text-[13px] text-muted-foreground mb-8">Preferencias de tu cuenta</p>

      <div className="border border-border rounded-lg bg-surface divide-y divide-border">
        {/* Currency */}
        <div className="p-5">
          <label className="text-[13px] font-medium text-foreground block mb-2">Moneda predeterminada</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full bg-background border border-border rounded-lg py-2 px-3 text-[13px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
          >
            <option value="COP">Peso Colombiano (COP)</option>
            <option value="USD">Dólar Estadounidense (USD)</option>
            <option value="EUR">Euro (EUR)</option>
            <option value="MXN">Peso Mexicano (MXN)</option>
          </select>
        </div>

        {/* Language */}
        <div className="p-5">
          <label className="text-[13px] font-medium text-foreground block mb-2">Idioma</label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full bg-background border border-border rounded-lg py-2 px-3 text-[13px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
          >
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[13px] font-medium text-foreground block">Notificaciones por correo</span>
            <span className="text-[12px] text-muted-foreground">Alertas sobre cambios en tus vuelos y rutas</span>
          </div>
          <button
            onClick={() => setNotifs(!notifs)}
            className={`relative w-10 h-6 rounded-full transition-colors ${notifs ? 'bg-accent' : 'bg-border'}`}
          >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${notifs ? 'translate-x-4' : ''}`} />
          </button>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="mt-6 w-full py-2.5 rounded-lg bg-accent text-accent-foreground text-[13px] font-medium hover:opacity-90 transition-opacity"
      >
        {saved ? '✓ Guardado' : 'Guardar cambios'}
      </button>
    </div>
  );
}
