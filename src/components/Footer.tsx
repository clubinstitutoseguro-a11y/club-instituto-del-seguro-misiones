import Link from 'next/link';

interface FooterProps {
  logoUrl: string;
}

const FOOTER_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/el-club', label: 'Quiénes somos' },
  { href: '/proyecto-muelle', label: 'Proyecto del muelle' },
  { href: '/planos', label: 'Planos y diseño' },
  { href: '/inversiones', label: 'Inversiones' },
  { href: '/galeria', label: 'Galería' },
  { href: '/contacto', label: 'Contacto' },
];

export function Footer({ logoUrl }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-white p-1">
                <img
                  src={logoUrl || '/images/logo/logo-club.jpg'}
                  alt="Club Instituto del Seguro – Misiones"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold tracking-wide text-white">
                  CLUB INSTITUTO DEL SEGURO – MISIONES
                </p>
                <p className="text-sm text-slate-300">Asociación Civil sin fines de lucro.</p>
                <p className="text-xs text-slate-400">Posadas, Misiones, Argentina.</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              Institución civil constituida el 6 de abril de 1965, orientada a la promoción social,
              deportiva, cultural y al desarrollo responsable de infraestructura junto al río Paraná.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Navegación Institucional
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Información Legal y Uso
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacidad" className="text-slate-300 transition-colors hover:text-white">
                  Aviso de privacidad
                </Link>
              </li>
              <li>
                <Link href="/privacidad#condiciones" className="text-slate-300 transition-colors hover:text-white">
                  Condiciones de uso
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-400 transition-colors hover:text-white">
                  Acceso administración
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Asociación Civil Club Instituto del Seguro – Misiones. Todos
            los derechos reservados.
          </p>
          <p>
            La documentación técnica y las propuestas de desarrollo publicadas tienen carácter
            preliminar y conceptual.
          </p>
        </div>
      </div>
    </footer>
  );
}
