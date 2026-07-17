'use client';

import React from 'react';

export function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Crear viaje',
      desc: 'Introduce tu destino (país/ciudad), fechas estimadas y número de viajeros.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      )
    },
    {
      num: '02',
      title: 'Agregar destinos',
      desc: 'Elige los monumentos, parques o atracciones que sueñas visitar.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25gA7.5 7.5 0 0119.5 10.5z" />
        </svg>
      )
    },
    {
      num: '03',
      title: 'Construir itinerario',
      desc: 'Ordena cronológicamente tus paradas y actividades para cada día.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      )
    },
    {
      num: '04',
      title: 'Organizar presupuesto',
      desc: 'Controla costes estimativos, añade gastos y gestiona saldos.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5h16.5M5.25 7.5h13.5m-12 3h10.5m-9 3h7.5m-6 3h4.5" />
        </svg>
      )
    },
    {
      num: '05',
      title: 'Visualizar rutas',
      desc: 'Obtén distancias y tiempos reales siguiendo carreteras sobre el mapa.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
        </svg>
      )
    },
    {
      num: '06',
      title: 'Disfrutar',
      desc: 'Comparte con tu grupo, exporta y vive la aventura de forma ordenada.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.59 2.5a14.98 14.98 0 00-6.16 12.12c0 2.3.52 4.47 1.45 6.42m10.8-6.17c-1 .73-2.12 1.25-3.32 1.5M9.59 21c-2.3 0-4.47-.52-6.42-1.45M9.59 21v-4.8" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-20 border-t border-border bg-background select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-[11px] font-semibold text-accent uppercase tracking-wider">Flujo de Trabajo</h2>
          <p className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">¿Cómo funciona?</p>
          <p className="text-[13px] text-muted-foreground leading-relaxed">
            Hemos resumido la planificación compleja de tus viajes en un proceso lineal y sumamente ágil.
          </p>
        </div>

        {/* Timeline Horizontal / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative">
          {steps.map((s, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center space-y-3 p-4 group">
              {/* Counter Circle */}
              <div className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-accent shadow-sm group-hover:border-accent/40 transition-colors">
                {s.icon}
              </div>
              
              <span className="text-[10px] font-mono text-muted-foreground block">{s.num}</span>
              <h3 className="text-[13px] font-semibold text-foreground">{s.title}</h3>
              <p className="text-[12px] text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
