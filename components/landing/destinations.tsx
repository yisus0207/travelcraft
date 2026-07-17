'use client';

import React from 'react';

export function Destinations() {
  return (
    <section id="map-routing" className="py-20 border-t border-border bg-surface select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <h2 className="text-[11px] font-semibold text-accent uppercase tracking-wider">Trazado Geográfico Real</h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight leading-snug">
              Mapas interactivos con <br className="hidden sm:inline" />
              rutas de carretera reales
            </h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Olvídate de las líneas rectas falsas "de punto a punto". TravelCraft conecta tus destinos calculando las calles y carreteras reales (OSRM), brindándote la distancia y la duración de tránsito exacta.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 justify-center lg:justify-start">
                <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center text-[10px] shrink-0 mt-0.5 font-bold">✓</span>
                <p className="text-[12px] text-muted-foreground text-left max-w-sm">Distancias reales en kilómetros según el método de viaje (Auto, Caminar, Bici).</p>
              </div>
              <div className="flex items-start gap-3 justify-center lg:justify-start">
                <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center text-[10px] shrink-0 mt-0.5 font-bold">✓</span>
                <p className="text-[12px] text-muted-foreground text-left max-w-sm">Cálculo de tiempos de tránsito estimados en horas/minutos.</p>
              </div>
            </div>
          </div>

          {/* Visual Map Mockup (Vercel Style) */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="w-full max-w-[500px] aspect-[4/3] border border-border rounded-xl bg-background overflow-hidden relative shadow-lg flex flex-col justify-between animate-float-delayed">
              
              {/* Header inside mockup */}
              <div className="h-10 border-b border-border bg-surface px-4 flex items-center justify-between z-10">
                <span className="text-[11px] font-semibold text-foreground">Vista del Mapa</span>
                <span className="text-[10px] font-mono text-muted-foreground bg-surface-secondary px-2 py-0.5 rounded border">OSRM Routing</span>
              </div>

              {/* Map background grid with route paths */}
              <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-900 bg-grid-pattern opacity-60 flex items-center justify-center">
                <svg className="w-full h-full absolute inset-0 text-accent/30 pointer-events-none" viewBox="0 0 400 300">
                  {/* Clean highway routing line */}
                  <path d="M 50,220 C 120,160 180,240 250,150 S 320,120 350,80" fill="none" stroke="#2563eb" strokeWidth="3" />
                  
                  {/* Pins */}
                  <circle cx="50" cy="220" r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="250" cy="150" r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="350" cy="80" r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                </svg>

                {/* Overlaid travel info card */}
                <div className="absolute top-12 right-4 bg-surface border border-border shadow-md rounded-lg p-2.5 text-[10px] space-y-1 z-10">
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-muted-foreground">Santa Rosa ➔ Filandia</span>
                    <strong className="text-foreground font-bold">1h 15 min</strong>
                  </div>
                </div>
              </div>

              {/* Float info */}
              <div className="m-3 bg-surface/90 border border-border rounded-lg p-3 z-10 flex items-center justify-between text-[11px] shadow-sm mt-auto max-w-[280px]">
                <div>
                  <span className="text-[9px] text-muted-foreground uppercase block">Distancia por carretera</span>
                  <strong className="text-foreground font-bold">42.8 km</strong>
                </div>
                <div className="h-5 border-r border-border mx-2" />
                <div>
                  <span className="text-[9px] text-muted-foreground uppercase block">Duración</span>
                  <strong className="text-foreground font-bold">58 min</strong>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
