'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react';
import type { GalleryItem } from '@/lib/content';

const CATEGORIES = [
  'Todas',
  'Instalaciones del Club',
  'Proyecto del muelle',
  'Planos y arquitectura',
  'Espacios gastronómicos',
  'Infraestructura náutica',
  'Avances de obra',
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState('Todas');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    category === 'Todas' ? items : items.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      {/* Filtros por categoría */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setLightboxIdx(null);
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              category === cat
                ? 'bg-[#0B1F3A] text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grilla de fotografías */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-[#F4F6F9] px-6 py-16 text-center">
          <ImageOff className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="font-heading mt-3 text-lg font-bold text-[#0B1F3A]">
            Sin registros en esta categoría por el momento
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Los registros fotográficos de avances de obra se incorporarán únicamente cuando existan
            trabajos ejecutados y verificados.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1F3A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164273]"
                aria-label={`Ampliar ${item.title}`}
              >
                <img
                  src={item.image_url}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
                />
                <span
                  className={`absolute top-3 left-3 rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow-xs ${
                    item.is_conceptual
                      ? 'bg-[#0B1F3A]/90 text-amber-300'
                      : 'bg-[#1F6E43]/95 text-white'
                  }`}
                >
                  {item.is_conceptual ? 'Render / Conceptual' : 'Fotografía real'}
                </span>
                <span className="absolute right-3 bottom-3 rounded-md bg-black/55 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#164273]">
                  {item.category}
                </span>
                <h3 className="font-heading mt-1 text-base font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Visor Lightbox Ampliado */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex flex-col bg-[#061222]/95 p-4 text-white"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                {activeItem.category} ·{' '}
                {activeItem.is_conceptual ? 'Representación conceptual' : 'Fotografía real'}
              </span>
              <h2 className="font-heading text-lg font-bold">{activeItem.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="rounded-md bg-slate-800 p-2 text-slate-200 hover:bg-slate-700"
              aria-label="Cerrar visor"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
            {filtered.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                className="absolute left-2 z-10 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <img
              src={activeItem.image_url}
              alt={activeItem.title}
              className="max-h-[75vh] max-w-full object-contain"
            />

            {filtered.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                className="absolute right-2 z-10 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-3 text-xs text-slate-300">
            <p>{activeItem.description}</p>
            <span className="font-mono text-slate-400">
              {lightboxIdx + 1} / {filtered.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
