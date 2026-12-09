'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio' },
  { href: '/el-club', label: 'El Club' },
  { href: '/proyecto-muelle', label: 'Proyecto del Muelle' },
  { href: '/planos', label: 'Planos y Diseño' },
  { href: '/inversiones', label: 'Inversiones' },
  { href: '/galeria', label: 'Galería' },
  { href: '/contacto', label: 'Contacto' },
];

interface NavbarProps {
  logoUrl: string;
  clubName: string;
}

export function Navbar({ logoUrl, clubName }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164273]"
          aria-label={clubName}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-0.5">
            <img
              src={logoUrl || '/images/logo/logo-club.jpg'}
              alt="Logotipo Club Instituto del Seguro – Misiones"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#164273]">
              Club Instituto del Seguro
            </span>
            <span className="block text-[11px] font-medium tracking-[0.18em] text-[#1F6E43] uppercase">
              Misiones · Est. 1965
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
