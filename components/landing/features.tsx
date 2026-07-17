'use client';

import React from 'react';

export function Features() {
  const cards = [
    {
      title: 'Alojamiento Centralizado',
      desc: 'Almacena la dirección de tu hotel, fechas de check-in y códigos de reserva. Ten todo al alcance de tu mano sin buscar en correos.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-accent">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3a.75.75 0 01.75-.75h3a.75.75 0 01.75.75v3m-6 0h6" />
        </svg>
      ),
      preview: (
        <div className="border border-border/80 rounded-lg p-3 bg-surface-secondary space-y-2 mt-4 text-[12px]">
          <div className="flex items-center justify-between border-b pb-2">
            <strong className="text-foreground font-semibold">Hacienda Combia</strong>
            <span className="text-[10px] font-mono bg-accent-soft text-accent px-1.5 py-0.5 rounded">Reserva OK</span>
          </div>
          <p className="text-muted-foreground text-[11px] leading-relaxed">Km 4 Vía al Edén, Armenia</p>
          <div className="flex justify-between text-[10px] text-muted-foreground pt-1">
            <span>In: 16 Ago 15:00</span>
            <span>Out: 19 Ago 11:00</span>
          </div>
        </div>
      )
    },
    {
      title: 'Presupuestos Inteligentes',
      desc: 'Controla gastos en múltiples monedas de forma nativa. Asigna presupuestos a hoteles, transporte y comidas para evitar sorpresas.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-accent">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      preview: (
        <div className="border border-border/80 rounded-lg p-3 bg-surface-secondary space-y-2.5 mt-4 text-[12px]">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-muted-foreground">Total Gastado</span>
            <strong className="text-foreground font-semibold">$1,320,000 COP</strong>
          </div>
          <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
            <div className="bg-accent h-full w-[85%]" />
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Hospedaje: 45%</span>
            <span>Transporte: 18%</span>
          </div>
        </div>
      )
    },
    {
      title: 'Itinerario Cronológico',
      desc: 'Organiza tus actividades hora por hora. Arrastra y suelta para reprogramar tu día sin perder el control sobre el resto del viaje.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-accent">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
        </svg>
      ),
      preview: (
        <div className="border border-border/80 rounded-lg p-3 bg-surface-secondary space-y-2 mt-4 text-[12px]">
          <div className="flex items-start gap-2 text-[11px]">
            <span className="text-muted-foreground font-mono">09:30</span>
            <div className="flex-1">
              <strong className="text-foreground font-semibold block">Termales Santa Rosa</strong>
              <span className="text-muted-foreground text-[10px] block">Cabal, Risaralda</span>
            </div>
          </div>
          <div className="border-t border-border/30 pt-1.5 flex items-start gap-2 text-[11px]">
            <span className="text-muted-foreground font-mono">14:30</span>
            <div className="flex-1">
              <strong className="text-foreground font-semibold block">Filandia y Mirador</strong>
              <span className="text-muted-foreground text-[10px] block">Filandia, Quindío</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-20 border-t border-border bg-surface select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-[11px] font-semibold text-accent uppercase tracking-wider">Organización Absoluta</h2>
          <p className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">Todo lo que necesitas, centralizado</p>
          <p className="text-[13px] text-muted-foreground leading-relaxed">
            Hemos consolidado las herramientas esenciales en una sola interfaz limpia para que puedas enfocarte en disfrutar, no en organizar datos sueltos.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <div key={idx} className="border border-border bg-background rounded-xl p-6 flex flex-col justify-between hover:border-accent/20 transition-colors">
              <div>
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  {c.icon}
                </div>
                <h3 className="text-[15px] font-semibold text-foreground mb-2">{c.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
              {c.preview}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
