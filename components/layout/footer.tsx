'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: 'Producto',
      links: [
        { label: 'Características', href: '#features' },
        { label: 'Cómo funciona', href: '#how-it-works' },
        { label: 'Mapa Inteligente', href: '#map-routing' },
        { label: 'Asistente IA', href: '#ai' },
      ],
    },
    {
      title: 'Compañía',
      links: [
        { label: 'Sobre nosotros', href: '#' },
        { label: 'Blog de viaje', href: '#' },
        { label: 'Prensa', href: '#' },
        { label: 'Carreras', href: '#' },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { label: 'Soporte 24/7', href: '#' },
        { label: 'Guías de destinos', href: '#' },
        { label: 'Preguntas frecuentes', href: '#faq' },
        { label: 'Estado del servicio', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Términos de servicio', href: '#' },
        { label: 'Políticas de privacidad', href: '#' },
        { label: 'Seguridad', href: '#' },
        { label: 'Cookies', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-surface border-t border-border mt-auto shrink-0 select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                TravelCraft
              </span>
            </Link>
            <p className="text-[13px] text-muted-foreground leading-relaxed max-w-sm">
              La plataforma inteligente para planificar, presupuestar y registrar tu próximo viaje en un solo lugar. Diseñado para viajeros exigentes.
            </p>
            
            {/* Social icons */}
            <div className="flex items-center gap-3.5 pt-2">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="X (Twitter)">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {sections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-[12px] font-semibold text-foreground uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-muted-foreground">
          <span>&copy; {currentYear} TravelCraft Inc. Todos los derechos reservados.</span>
          <div className="flex items-center gap-4">
            <span className="cursor-pointer hover:text-foreground">Español (ES)</span>
            <span>&bull;</span>
            <span className="cursor-pointer hover:text-foreground">Soporte</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
