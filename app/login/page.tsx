'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  const inputClass = "w-full bg-background border border-border hover:border-accent/40 focus:border-accent focus:ring-1 focus:ring-accent rounded-lg py-2.5 px-3.5 text-[13px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none";
  const labelClass = "text-[12px] font-medium text-foreground block";

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background select-none overflow-hidden">
      
      {/* LEFT COLUMN: Visual composition of product & travel branding */}
      <div className="hidden lg:flex lg:col-span-5 bg-zinc-950 border-r border-border relative flex-col justify-between p-12 select-none overflow-hidden">
        
        {/* Subtle grid and accent background lights */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-accent/10 blur-[80px]" />

        {/* Top brand header */}
        <Link href="/" className="flex items-center gap-2.5 z-10">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">
            TravelCraft
          </span>
        </Link>

        {/* Floating preview item simulating travel details */}
        <div className="relative z-10 w-full max-w-[340px] mx-auto space-y-4">
          <div className="border border-border/40 bg-zinc-900/60 backdrop-blur p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <div>
                <span className="text-[10px] text-zinc-400 font-mono uppercase block">Próxima ruta</span>
                <span className="text-[13px] text-white font-semibold">Medellín ➔ Armenia</span>
              </div>
              <span className="text-[11px] font-medium text-accent bg-accent/15 px-2 py-0.5 rounded">Auto</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">Distancia</span>
                <span className="text-white font-medium">391.1 km</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">Paradas</span>
                <span className="text-white font-medium">6 destinos</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">Presupuesto</span>
                <span className="text-white font-medium">$1,320,000 COP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quotes */}
        <div className="z-10 max-w-sm">
          <blockquote className="space-y-2">
            <p className="text-[13px] text-zinc-300 leading-relaxed font-medium italic">
              "La manera más elegante y estructurada de planificar mis viajes sin complicarme con hojas de cálculo o mapas estáticos."
            </p>
            <footer className="text-[11px] text-zinc-500 font-mono">
              &mdash; Viajero frecuente en Colombia
            </footer>
          </blockquote>
        </div>
      </div>

      {/* RIGHT COLUMN: Form */}
      <div className="col-span-1 lg:col-span-7 flex flex-col justify-between p-6 md:p-12 relative min-h-screen">
        
        {/* Top header containing ThemeToggle */}
        <div className="flex items-center justify-between lg:justify-end">
          <Link href="/" className="flex items-center gap-2.5 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              TravelCraft
            </span>
          </Link>
          <ThemeToggle />
        </div>

        {/* Centered Login Card */}
        <div className="w-full max-w-[360px] mx-auto my-auto space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Bienvenido de vuelta</h2>
            <p className="text-[12px] text-muted-foreground">Ingresa tus datos para acceder a tu planificador de viajes.</p>
          </div>

          {/* Social login */}
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="w-full flex items-center justify-center gap-2 border border-border bg-background hover:bg-surface-secondary py-2 px-4 rounded-lg text-[13px] font-medium text-foreground transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-1.14 2.77-2.4 3.61v3h3.86c2.26-2.09 3.59-5.17 3.59-8.46z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.12C3.26 21.3 7.37 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29a7.18 7.18 0 010-4.58V6.59H1.29a11.94 11.94 0 000 10.82l3.98-3.12z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.59l3.98 3.12c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            <span>Continuar con Google</span>
          </button>

          {/* Separator */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-border/80"></div>
            <span className="flex-shrink mx-4 text-muted-foreground/60 text-[11px] font-mono uppercase">o</span>
            <div className="flex-grow border-t border-border/80"></div>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className={labelClass}>Correo electrónico</label>
              <input
                id="email" type="email" placeholder="nombre@correo.com" required
                value={email} onChange={e => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className={labelClass}>Contraseña</label>
                <a href="#" className="text-[11px] font-medium text-accent hover:opacity-90">¿Olvidaste tu contraseña?</a>
              </div>
              <div className="relative">
                <input
                  id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required
                  value={password} onChange={e => setPassword(e.target.value)}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)}
                  className="w-3.5 h-3.5 border-border rounded bg-background accent-accent focus:ring-0 cursor-pointer"
                />
                <span className="text-[12px] text-muted-foreground">Recordarme en este equipo</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-accent text-accent-foreground text-[13px] font-medium hover:opacity-90 transition-opacity shadow-sm mt-2"
            >
              Iniciar sesión
            </button>
          </form>

          <div className="text-center text-[12px] text-muted-foreground pt-4">
            ¿No tienes una cuenta?{' '}
            <Link href="/login" className="font-semibold text-accent hover:underline">
              Crea una cuenta gratis
            </Link>
          </div>
        </div>

        {/* Footer links */}
        <div className="flex justify-between items-center text-[11px] text-muted-foreground pt-8 border-t border-border/40 w-full max-w-[360px] mx-auto">
          <span>&copy; TravelCraft</span>
          <div className="flex gap-3">
            <a href="#" className="hover:text-foreground">Ayuda</a>
            <a href="#" className="hover:text-foreground">Privacidad</a>
          </div>
        </div>
      </div>
    </div>
  );
}
