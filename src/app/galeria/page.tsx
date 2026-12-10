import type { Metadata } from 'next';
import { getGalleryItems } from '@/lib/content';
import { GalleryGrid } from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Galería',
  description:
    'Galería institucional del Club Instituto del Seguro – Misiones: fotografías reales de las instalaciones y representaciones conceptuales del proyecto del muelle.',
};

export const dynamic = 'force-dynamic';

export default function GaleriaPage() {
  const items = getGalleryItems();

  return (
    <div>
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Registro Visual Institucional
          </p>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Galería
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Fotografías reales de las instalaciones actuales del Club en Posadas y representaciones
            conceptuales del anteproyecto de infraestructura fluvial.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={items} />
        </div>
      </section>
    </div>
  );
}
