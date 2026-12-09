import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getSiteSettings } from '@/lib/content';

export const metadata: Metadata = {
  title: {
    default: 'Club Instituto del Seguro – Misiones | Posadas',
    template: '%s | Club Instituto del Seguro – Misiones',
  },
  description:
    'Plataforma institucional de la Asociación Civil Club Instituto del Seguro – Misiones (Posadas). Identidad, instalaciones, proyecto de muelle fluvial y oportunidades de inversión.',
  robots: {
    index: true,
    follow: true,
  },
};

export const dynamic = 'force-dynamic';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();

  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#132238]">
        <Navbar
          logoUrl={settings.logo_url || '/images/logo/logo-club.jpg'}
          clubName={settings.club_name || 'CLUB INSTITUTO DEL SEGURO – MISIONES'}
        />
        <main className="flex-1">{children}</main>
        <Footer logoUrl={settings.logo_url || '/images/logo/logo-club.jpg'} />
      </body>
    </html>
  );
}
