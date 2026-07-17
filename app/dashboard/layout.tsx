'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';

// ---------------------------------------------------------------------------
// SVG ICON COMPONENTS (Heroicons Outline style, 20x20, stroke 1.5)
// ---------------------------------------------------------------------------
const IconTrips = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
  </svg>
);

const IconMap = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-4.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.466.733-3.559" />
  </svg>
);

const IconBudget = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
  </svg>
);

const IconMemories = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
  </svg>
);

const IconSettings = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const IconBell = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-[18px] h-[18px]">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
  </svg>
);

const IconSearch = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const IconLogout = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
  </svg>
);

const IconMenu = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const IconClose = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconChevron = ({ collapsed }: { collapsed: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-4 h-4 transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

// ---------------------------------------------------------------------------
// NAV ITEMS DEFINITION
// ---------------------------------------------------------------------------
const mainNav = [
  { label: 'Viajes', href: '/dashboard', icon: IconTrips },
  { label: 'Mapa', href: '/dashboard/map', icon: IconMap },
];

const toolsNav = [
  { label: 'Presupuestos', href: '/dashboard/budget', icon: IconBudget },
  { label: 'Recuerdos', href: '/dashboard/memories', icon: IconMemories },
];

const systemNav = [
  { label: 'Configuración', href: '/dashboard/settings', icon: IconSettings },
];

// ---------------------------------------------------------------------------
// NOTIFICATIONS DATA
// ---------------------------------------------------------------------------
const notifications = [
  { id: 1, text: 'Tu itinerario de Kioto está listo.', time: 'Hace 5 min', unread: true },
  { id: 2, text: 'Sofía se unió a tu viaje "EuroTrip".', time: 'Hace 2 horas', unread: true },
  { id: 3, text: 'Cambio de puerta para tu vuelo JAL073.', time: 'Hace 1 día', unread: false },
];

// ---------------------------------------------------------------------------
// LAYOUT COMPONENT
// ---------------------------------------------------------------------------
export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const router = useRouter();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard' || pathname.startsWith('/dashboard/trips');
    return pathname.startsWith(href);
  };

  const getBreadcrumb = () => {
    if (pathname.startsWith('/dashboard/trips/')) {
      return 'Planificador';
    }
    if (pathname === '/dashboard/map') return 'Mapa Global';
    if (pathname === '/dashboard/budget') return 'Presupuestos';
    if (pathname === '/dashboard/memories') return 'Recuerdos';
    if (pathname === '/dashboard/settings') return 'Configuración';
    return 'Viajes';
  };

  // Render a single nav link
  const NavItem = ({ item, showLabel }: { item: typeof mainNav[0]; showLabel: boolean }) => {
    const active = isActive(item.href);
    return (
      <Link
        href={item.href}
        onClick={() => setMobileOpen(false)}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150 ${
          active
            ? 'bg-accent-soft text-accent'
            : 'text-muted-foreground hover:text-foreground hover:bg-surface-secondary'
        } ${!showLabel ? 'justify-center' : ''}`}
        title={!showLabel ? item.label : undefined}
      >
        <item.icon />
        {showLabel && <span>{item.label}</span>}
      </Link>
    );
  };

  // Render a nav section
  const NavSection = ({ items, showLabel }: { items: typeof mainNav; showLabel: boolean }) => (
    <div className="flex flex-col gap-0.5">
      {items.map((item) => (
        <NavItem key={item.href} item={item} showLabel={showLabel} />
      ))}
    </div>
  );

  return (
    <div className="h-screen flex overflow-hidden bg-background text-foreground">

      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside className={`hidden md:flex flex-col border-r border-border bg-surface shrink-0 transition-[width] duration-200 ease-out ${collapsed ? 'w-16' : 'w-60'}`}>
        {/* Logo */}
        <div className="h-12 flex items-center justify-between px-4 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center text-white shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </div>
            {!collapsed && <span className="text-sm font-semibold tracking-tight truncate">TravelCraft</span>}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded hover:bg-surface-secondary text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Colapsar sidebar"
          >
            <IconChevron collapsed={collapsed} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-3 flex flex-col gap-4 overflow-y-auto scrollbar-thin">
          <NavSection items={mainNav} showLabel={!collapsed} />
          <div className="border-t border-border" />
          <NavSection items={toolsNav} showLabel={!collapsed} />
          <div className="border-t border-border" />
          <NavSection items={systemNav} showLabel={!collapsed} />
        </nav>

        {/* Profile Footer */}
        <div className="px-3 py-3 border-t border-border shrink-0">
          <div className={`flex items-center gap-2.5 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-semibold shrink-0">
              JP
            </div>
            {!collapsed && (
              <>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-[13px] font-medium truncate">Juan Pérez</span>
                  <span className="text-[11px] text-muted-foreground truncate">juan@travelcraft.com</span>
                </div>
                <button
                  onClick={() => router.push('/')}
                  className="p-1.5 rounded hover:bg-surface-secondary text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                >
                  <IconLogout />
                </button>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* ─── MOBILE DRAWER ─── */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/40" />
          <aside className="relative flex flex-col w-64 bg-surface h-full border-r border-border animate-slide-in">
            <div className="h-12 flex items-center justify-between px-4 shrink-0">
              <span className="text-sm font-semibold tracking-tight">TravelCraft</span>
              <button onClick={() => setMobileOpen(false)} className="p-1 rounded hover:bg-surface-secondary text-muted-foreground">
                <IconClose />
              </button>
            </div>
            <nav className="flex-1 px-2 py-3 flex flex-col gap-4 overflow-y-auto scrollbar-thin">
              <NavSection items={mainNav} showLabel={true} />
              <div className="border-t border-border" />
              <NavSection items={toolsNav} showLabel={true} />
              <div className="border-t border-border" />
              <NavSection items={systemNav} showLabel={true} />
            </nav>
            <div className="px-3 py-3 border-t border-border shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-semibold shrink-0">JP</div>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-[13px] font-medium truncate">Juan Pérez</span>
                  <span className="text-[11px] text-muted-foreground truncate">juan@travelcraft.com</span>
                </div>
                <button onClick={() => router.push('/')} className="p-1.5 rounded hover:bg-surface-secondary text-muted-foreground hover:text-foreground" aria-label="Cerrar sesión">
                  <IconLogout />
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ─── MAIN CONTENT ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* ─── HEADER ─── */}
        <header className="h-12 border-b border-border bg-surface px-4 md:px-6 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="md:hidden p-1.5 text-foreground hover:bg-surface-secondary rounded" aria-label="Abrir menú">
              <IconMenu />
            </button>
            <nav className="flex items-center gap-1.5 text-[13px]">
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              <span className="text-muted-foreground/40">/</span>
              <span className="text-foreground font-medium">{getBreadcrumb()}</span>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden lg:flex items-center gap-2 bg-surface-secondary border border-border rounded-lg px-3 py-1.5 w-56 text-[13px] text-muted-foreground cursor-pointer hover:border-muted-foreground/30 transition-colors">
              <IconSearch />
              <span className="flex-1">Buscar...</span>
              <kbd className="text-[10px] bg-background border border-border rounded px-1.5 py-0.5 font-mono">⌘K</kbd>
            </div>

            <ThemeToggle />

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-surface-secondary rounded transition-colors relative"
                aria-label="Notificaciones"
              >
                <IconBell />
                <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-danger" />
              </button>

              {notifOpen && (
                <>
                  <div onClick={() => setNotifOpen(false)} className="fixed inset-0 z-40" />
                  <div className="absolute right-0 mt-2 w-80 bg-surface border border-border rounded-lg shadow-lg z-50 animate-fade-in">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                      <span className="text-[13px] font-semibold text-foreground">Notificaciones</span>
                      <button onClick={() => setNotifOpen(false)} className="text-[12px] text-accent hover:underline font-medium">Marcar leídas</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="px-4 py-3 hover:bg-surface-secondary transition-colors cursor-pointer border-b border-border last:border-0">
                          <div className="flex items-start gap-2.5">
                            {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />}
                            <div className={`flex-1 min-w-0 ${!n.unread ? 'ml-4' : ''}`}>
                              <p className={`text-[13px] leading-snug ${n.unread ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>{n.text}</p>
                              <span className="text-[11px] text-muted-foreground mt-0.5 block">{n.time}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Avatar */}
            <div className="w-7 h-7 rounded-full bg-accent/10 text-accent flex items-center justify-center text-[11px] font-semibold">
              JP
            </div>
          </div>
        </header>

        {/* ─── PAGE CONTENT ─── */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}
