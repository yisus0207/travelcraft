'use client';

import React from 'react';

export function Testimonials() {
  const reviews = [
    {
      name: 'Carlos Mendoza',
      role: 'Viajero frecuente',
      comment: 'Planificar mi viaje de 4 días al Eje Cafetero con TravelCraft fue una experiencia sumamente fluida. El mapa trazó las rutas por carreteras reales de forma impecable.',
      initials: 'CM',
    },
    {
      name: 'Elena Rostova',
      role: 'Nómada digital',
      comment: 'Me encanta que agrupe presupuestos en dólares y pesos colombianos de forma tan transparente. El asistente de inteligencia artificial me recomendó un orden óptimo de paradas.',
      initials: 'ER',
    },
    {
      name: 'Julio Pérez',
      role: 'Organizador de viajes grupales',
      comment: 'Ya no tengo que usar hojas de cálculo ni Google Maps por separado. TravelCraft consolida el hotel, el itinerario diario y los trayectos en una única pantalla de 2 columnas.',
      initials: 'JP',
    },
  ];

  return (
    <section id="testimonials" className="py-20 border-t border-border bg-background select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-[11px] font-semibold text-accent uppercase tracking-wider">Opiniones</h2>
          <p className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">Testimonios de Viajeros</p>
          <p className="text-[13px] text-muted-foreground leading-relaxed">
            Descubre cómo planificadores y aventureros organizan sus trayectos utilizando nuestra plataforma.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <div key={idx} className="border border-border bg-surface rounded-xl p-6 flex flex-col justify-between hover:border-accent/15 transition-colors shadow-sm">
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                      <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed italic">
                  "{r.comment}"
                </p>
              </div>

              {/* Profile Card */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-[12px] font-semibold">
                  {r.initials}
                </div>
                <div>
                  <strong className="text-[12px] font-semibold text-foreground block">{r.name}</strong>
                  <span className="text-[10px] text-muted-foreground block">{r.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
