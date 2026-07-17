'use client';

import React from 'react';
import Link from 'next/link';

export function CallToAction() {
  return (
    <section className="py-24 border-t border-border bg-zinc-950 select-none relative overflow-hidden flex flex-col justify-center items-center text-center">
      
      {/* Background radial soft light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_50%,rgba(37,99,235,0.06),transparent)]" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10 space-y-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white leading-tight">
          Planifica tu próximo viaje <br />
          de forma inteligente hoy mismo.
        </h2>
        <p className="text-[13px] sm:text-[14px] text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Únete a miles de viajeros que ya optimizan sus presupuestos, trazan rutas reales y guardan sus mejores recuerdos en TravelCraft de forma gratuita.
        </p>
        <div className="pt-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground text-[13px] font-medium hover:opacity-90 transition-opacity"
          >
            Comenzar gratis
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
