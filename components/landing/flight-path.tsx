'use client';

import React, { useState, useEffect } from 'react';

export function FlightPath() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const totalScroll = doc.scrollHeight - doc.clientHeight;
      if (totalScroll <= 0) return;
      const pct = doc.scrollTop / totalScroll;
      // Clamp between 0 and 1
      setScrollPct(Math.min(Math.max(pct, 0), 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pathD = "M 150,200 C 900,450 100,850 180,1300 C 1000,1750 100,2150 180,2600 C 1000,3050 100,3450 180,3900 C 1000,4350 400,4450 600,4550";

  return (
    <div className="absolute inset-0 w-full h-[calc(100%-500px)] pointer-events-none z-20 select-none overflow-hidden hidden lg:block">
      <div className="max-w-6xl mx-auto w-full h-full relative">
        <svg
          className="absolute inset-0 w-full h-full text-accent/20 dark:text-accent/10"
          viewBox="0 0 1200 4700"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Main Flight Path Dotted Trail */}
          <path
            d={pathD}
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6,8"
          />
        </svg>

        {/* Floating Paper Airplane */}
        <div
          className="absolute w-5 h-5 text-accent transition-all duration-75 select-none prefers-reduced-motion:hidden"
          style={{
            offsetPath: `path('${pathD}')`,
            offsetDistance: `${scrollPct * 100}%`,
            offsetRotate: 'auto 90deg',
            left: 0,
            top: 0
          }}
        >
          {/* Paper Airplane SVG */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-[0_2px_8px_rgba(37,99,235,0.4)]">
            <path d="M1.946 9.315c-.522.174-.527.455.01.634l6.42 2.14 2.14 6.42c.178.537.46.53.633.01l6.905-20.716c.174-.522-.11-.806-.63-.63L1.946 9.315z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
