'use client';

import React from 'react';

const memories = [
  { id: 'm-1', title: 'Las palmas de cera gigantes', trip: 'Eje Cafetero', comment: 'El Valle del Cocora es mágico, sus palmeras gigantes tocan las nubes.', rating: 5, date: '18 ago 2026' },
  { id: 'm-2', title: 'Café delicioso en Filandia', trip: 'Eje Cafetero', comment: 'La vista desde el mirador y el café en la plaza principal son inigualables.', rating: 5, date: '17 ago 2026' },
  { id: 'm-3', title: 'Atardecer en templo dorado', trip: 'Kioto', comment: 'El reflejo del oro con la luz de la tarde es inolvidable.', rating: 5, date: '12 oct 2026' },
  { id: 'm-4', title: 'El mejor Fire Ramen de Kioto', trip: 'Kioto', comment: 'Experiencia increíble ver el fuego tan cerca. Sabor muy intenso.', rating: 4, date: '11 oct 2026' },
  { id: 'm-5', title: 'Paseo por el Coliseo Romano', trip: 'Roma', comment: 'El tour nocturno es impresionante. Hay poca gente y buena iluminación.', rating: 5, date: '06 dic 2026' },
];

export default function MemoriesPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-xl font-semibold text-foreground mb-1">Recuerdos</h1>
      <p className="text-[13px] text-muted-foreground mb-8">Tus experiencias y notas de viaje</p>

      <div className="space-y-3">
        {memories.map((m) => (
          <div key={m.id} className="border border-border rounded-lg bg-surface p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-accent bg-accent-soft px-2 py-0.5 rounded">{m.trip}</span>
                <span className="text-[11px] text-muted-foreground">{m.date}</span>
              </div>
              <div className="flex items-center gap-0.5 text-amber-500 text-[12px]">
                {Array.from({ length: m.rating }).map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                    <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
            </div>
            <h3 className="text-[14px] font-semibold text-foreground mb-1">{m.title}</h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed">{m.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
