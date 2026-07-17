'use client';

import React from 'react';
import Link from 'next/link';

export function Hero() {
  const mockupActivities = [
    { num: 1, title: 'Salida terrestre Medellín', time: '04:30', location: 'Terminal del Norte' },
    { num: 2, title: 'Termales Santa Rosa', time: '09:30', location: 'Santa Rosa de Cabal' },
    { num: 3, title: 'Filandia y Mirador Encanto', time: '14:30', location: 'Mirador Colina' },
    { num: 4, title: 'Parque del Café', time: '09:30', location: 'Montenegro, Quindío' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background select-none">
      
      {/* Aurora Ambient Lighting Effect */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-secondary border border-border text-[11px] font-semibold text-muted-foreground shadow-sm">
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
            </span>
            <span>Inteligencia Artificial aplicada al turismo</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.15] text-foreground font-sans">
            Planifica, organiza y recorre <br className="hidden sm:inline" />
            <span className="text-accent">tu viaje en un solo lugar.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[14px] sm:text-[15px] text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Construye itinerarios inteligentes, gestiona presupuestos consolidados y visualiza rutas reales por carretera. Todo lo necesario para tu viaje sin hojas de cálculo ni pestañas infinitas.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <Link
              href="/login"
              className="w-full sm:w-auto text-center font-medium bg-accent text-accent-foreground hover:opacity-90 py-3 px-6 rounded-lg shadow-sm transition-opacity text-[13px]"
            >
              Comenzar gratis
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto text-center font-medium border border-border bg-surface hover:bg-surface-secondary py-3 px-6 rounded-lg text-[13px] text-foreground transition-colors"
            >
              Ver cómo funciona
            </a>
          </div>

          {/* High Fidelity Mockup of the Platform (Linear Style) */}
          <div className="w-full pt-8 animate-fade-in relative">
            <div className="w-full aspect-[16/9] border border-border rounded-xl bg-surface shadow-2xl overflow-hidden flex flex-col text-left animate-float-slow">
              
              {/* Window Header */}
              <div className="h-10 border-b border-border bg-surface-secondary px-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                </div>
                <div className="text-[11px] text-muted-foreground font-mono bg-background px-4 py-0.5 rounded border border-border">
                  app.travelcraft.com/trips/eje-cafetero
                </div>
                <div className="w-8" />
              </div>

              {/* Window Layout */}
              <div className="flex-1 flex overflow-hidden min-h-0">
                
                {/* 1. Sidebar */}
                <div className="w-14 md:w-44 border-r border-border bg-surface-secondary p-3 flex flex-col justify-between shrink-0">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 px-2.5 py-1">
                      <div className="w-5 h-5 rounded-md bg-accent flex items-center justify-center text-white text-[10px]">TC</div>
                      <span className="hidden md:inline text-[11px] font-semibold text-foreground">TravelCraft</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded bg-accent/15 text-accent text-[12px] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="hidden md:inline">Itinerarios</span>
                      </div>
                      <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded text-muted-foreground hover:text-foreground text-[12px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span className="hidden md:inline">Mapa Global</span>
                      </div>
                      <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded text-muted-foreground hover:text-foreground text-[12px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span className="hidden md:inline">Gastos</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Itinerary Panel */}
                <div className="w-48 md:w-64 border-r border-border p-4 overflow-y-auto shrink-0 flex flex-col gap-3">
                  <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider block">Día 1: Medellín ➔ Quindío</span>
                  {mockupActivities.map((act) => (
                    <div key={act.num} className="p-2.5 rounded-lg border border-border bg-background space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-foreground truncate">{act.title}</span>
                        <span className="text-[10px] font-mono text-muted-foreground shrink-0">{act.time}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground block truncate">{act.location}</span>
                    </div>
                  ))}
                </div>

                {/* 3. Map Protagonist Component */}
                <div className="flex-1 bg-surface-secondary relative flex flex-col justify-between overflow-hidden">
                  
                  {/* Fake map drawing using canvas/SVG lines for high fidelity */}
                  <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-900 bg-grid-pattern opacity-60 flex items-center justify-center">
                    <svg className="w-full h-full absolute inset-0 text-accent/30 pointer-events-none" viewBox="0 0 500 300">
                      {/* Dotted Route line */}
                      <path d="M 80,180 Q 200,120 300,160 T 420,80" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="6,4" />
                      
                      {/* Pins */}
                      <circle cx="80" cy="180" r="5" fill="#16a34a" />
                      <circle cx="210" cy="135" r="5" fill="#2563eb" />
                      <circle cx="300" cy="160" r="5" fill="#2563eb" />
                      <circle cx="420" cy="80" r="5" fill="#2563eb" />
                    </svg>

                    {/* Popups */}
                    <div className="absolute top-1/4 left-1/3 bg-surface border border-border shadow-md rounded-md p-2 text-[10px] space-y-0.5">
                      <strong className="text-foreground font-semibold">Mirador Filandia</strong>
                      <span className="text-muted-foreground block">Quindío, Colombia</span>
                    </div>
                  </div>

                  {/* Route details overlay */}
                  <div className="m-3 bg-surface/95 border border-border rounded-lg p-3 z-10 flex items-center justify-between text-[11px] shadow-sm mt-auto max-w-[280px]">
                    <div>
                      <span className="text-[9px] text-muted-foreground uppercase block">Distancia total</span>
                      <strong className="text-foreground font-bold">391.1 km</strong>
                    </div>
                    <div className="h-5 border-r border-border mx-2" />
                    <div>
                      <span className="text-[9px] text-muted-foreground uppercase block">Tiempo estimado</span>
                      <strong className="text-foreground font-bold">7h 55 min</strong>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
