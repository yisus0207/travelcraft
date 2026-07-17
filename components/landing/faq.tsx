'use client';

import React, { useState } from 'react';

interface FaqItemProps {
  question: string;
  answer: string;
}

function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left py-2 focus:outline-none"
      >
        <span className="text-[13px] sm:text-[14px] font-semibold text-foreground pr-4">
          {question}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className={`w-3.5 h-3.5 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-[12px] sm:text-[13px] text-muted-foreground leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function Faq() {
  const items = [
    {
      question: '¿Qué diferencia a TravelCraft de un planificador tradicional?',
      answer: 'A diferencia de los planificadores basados en tablas estáticas, TravelCraft te ofrece una planificación visual en dos columnas (itinerario + mapa). Además, calcula rutas por carreteras reales y consolida el presupuesto multidivisa automáticamente.',
    },
    {
      question: '¿Cómo funciona el trazado de rutas de carretera?',
      answer: 'Utilizamos la API de OSRM (Open Source Routing Machine) sobre cartografía de OpenStreetMap para calcular la trayectoria de tránsito exacta (conducción, caminata o bicicleta) entre tus paradas, en lugar de dibujar líneas rectas sobre el aire.',
    },
    {
      question: '¿Puedo planificar viajes internacionales?',
      answer: 'Sí, la plataforma admite la creación de viajes en cualquier parte del mundo. Puedes configurar presupuestos en múltiples divisas (COP, USD, EUR, MXN, etc.) y la IA se encargará de realizar el balance correcto.',
    },
    {
      question: '¿Es posible reordenar el itinerario de forma automática?',
      answer: 'Completamente. Puedes utilizar el asistente de IA integrado escribiendo "optimizar ruta" en el panel lateral, y reordenará cronológicamente tus paradas basándose en sus coordenadas geográficas reales de oeste a este.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-surface border-t border-border select-none animate-fade-in">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-[11px] font-semibold text-accent uppercase tracking-wider">Ayuda</h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">Preguntas frecuentes</h3>
          <p className="text-[13px] text-muted-foreground leading-relaxed">
            Todo lo que necesitas saber sobre el funcionamiento de TravelCraft.
          </p>
        </div>

        {/* Accordions */}
        <div className="border-t border-border divide-y divide-border/60">
          {items.map((item, idx) => (
            <FaqItem key={idx} question={item.question} answer={item.answer} />
          ))}
        </div>

      </div>
    </section>
  );
}
