import Link from 'next/link';
import { Anchor, ArrowRight, Building2, Compass, Landmark, Users } from 'lucide-react';
import { getSiteSettings } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const s = getSiteSettings();
  const introParagraphs = (s.intro_text || '').split('\n\n').filter(Boolean);

  return (
    <div>
      {/* 1. HERO PANORÁMICO DEL MUELLE */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#0B1F3A]">
        <img
          src={s.hero_image_url || '/images/muelle/muelle-atardecer-panoramico.jpg'}
          alt="Vista panorámica conceptual del proyecto del muelle del Club Instituto del Seguro – Misiones"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/75 via-[#0B1F3A]/45 to-[#0B1F3A]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="animate-fade-up inline-block border-l-2 border-[#1F6E43] pl-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200 sm:text-sm">
              {s.hero_eyebrow}
            </p>
            <h1 className="font-heading animate-fade-up-delay-1 mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {s.hero_title}
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {s.hero_subtitle}
            </p>

            <div className="animate-fade-up-delay-2 mt-9 flex flex-wrap gap-4">
              <Link
                href="/proyecto-muelle"
                className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-[#0B1F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-md"
              >
                CONOCÉ EL PROYECTO
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/inversiones"
                className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-[#0B1F3A]/60 px-6 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-[#0B1F3A]/85"
              >
                OPORTUNIDADES DE INVERSIÓN
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRESENTACIÓN INSTITUCIONAL BREVE */}
      <section className="border-b border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F6E43]">
                  Identidad Institucional
                </span>
                <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  {s.intro_title}
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7">
                {introParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <div className="pt-2">
                  <Link
                    href="/el-club"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#164273] transition-colors hover:text-[#0B1F3A]"
                  >
                    Conocer la historia e identidad del Club
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Tres bloques institucionales */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <Reveal delayMs={0}>
              <div className="h-full rounded-lg border border-slate-200 bg-[#F4F6F9] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
                <Landmark className="h-6 w-6 text-[#164273]" />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                  Trayectoria institucional
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Constituida el 6 de abril de 1965 en Posadas, Misiones, como asociación civil sin
                  fines de lucro con continuidad jurídica y arraigo comunitario.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <div className="h-full rounded-lg border border-slate-200 bg-[#F4F6F9] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
                <Users className="h-6 w-6 text-[#1F6E43]" />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                  Integración social y recreativa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Espacios consolidados de encuentro familiar, actividad deportiva, esparcimiento y
                  vida cultural junto al entorno ribereño.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={200}>
              <div className="h-full rounded-lg border border-slate-200 bg-[#F4F6F9] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
                <Compass className="h-6 w-6 text-[#164273]" />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                  Desarrollo y nuevos proyectos
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Planificación estratégica orientada a potenciar el frente fluvial con infraestructura
                  náutica, gastronomía y servicios de calidad.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN VISUAL DEDICADA AL MUELLE */}
      <section className="bg-[#F4F6F9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
                Infraestructura Fluvial Proyectada
              </span>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                {s.dock_section_title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {s.dock_section_desc}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="group overflow-hidden rounded-xl border border-slate-200 bg-[#0B1F3A] shadow-sm lg:col-span-7">
                <img
                  src="/images/muelle/muelle-aerea-frontal.jpg"
                  alt="Vista aérea conceptual del frente costero y los cuatro muelles proyectados"
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <div className="group overflow-hidden rounded-xl border border-slate-200 bg-[#0B1F3A] shadow-sm lg:col-span-5">
                <img
                  src={s.dock_preview_image || '/images/planos/plano-general-100x40.jpg'}
                  alt="Plano general conceptual del proyecto de infraestructura fluvial"
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-contain transition-transform duration-500 group-hover:scale-103"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  Documentación gráfica conceptual — Anteproyecto de muelle y área gastronómica
                </p>
                <p className="text-xs text-slate-500">
                  Propuesta preliminar sujeta a proyecto ejecutivo, estudios técnicos y
                  habilitaciones correspondientes.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/proyecto-muelle"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#164273]"
                >
                  EXPLORAR EL PROYECTO
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/planos"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                >
                  Ver planos técnicos
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SECCIÓN DE INVERSIONES */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 rounded-xl bg-[#0B1F3A] p-8 text-white shadow-sm sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Desarrollo y Participación Económica
                </span>
                <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  {s.invest_section_title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {s.invest_section_desc}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-sm font-semibold">Área Gastronómica</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Bar, restaurante y terraza exterior frente al río.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                    <Anchor className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-sm font-semibold">Infraestructura Náutica</p>
                      <p className="mt-1 text-xs text-slate-300">
                        Sectores de amarre, pasarelas y servicios complementarios.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start justify-center lg:col-span-5 lg:items-end">
                <Link
                  href="/inversiones"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-bold tracking-wide text-[#0B1F3A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
                >
                  CONOCER LAS OPORTUNIDADES
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-xs text-slate-400 lg:text-right">
                  Información institucional sujeta a evaluación y encuadre jurídico.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. CONTACTO INSTITUCIONAL RÁPIDO */}
      <section className="bg-[#F4F6F9] py-16">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B1F3A]">
                Contacto Institucional y Ubicación
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {s.legal_name} · {s.parcel_address_ref}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contacto"
                className="rounded-md bg-[#164273] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F3A]"
              >
                Contactate con el Club
              </Link>
              <Link
                href="/galeria"
                className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
              >
                Ver Galería
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
