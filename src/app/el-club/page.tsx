import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Building, Compass, HeartHandshake, Trophy, Users } from 'lucide-react';
import { getSiteSettings } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'El Club — Quiénes somos',
  description:
    'Historia, identidad institucional y ejes de acción de la Asociación Civil Club Instituto del Seguro – Misiones, constituida el 6 de abril de 1965 en Posadas.',
};

export const dynamic = 'force-dynamic';

const AXES = [
  {
    title: 'Social',
    icon: Users,
    description:
      'Promover relaciones de camaradería, cooperación y socialización entre asociados y sus familias, ofreciendo espacios de convivencia y encuentro.',
  },
  {
    title: 'Deportivo',
    icon: Trophy,
    description:
      'Impulsar actividades físicas, deportivas y recreativas para diferentes edades y grupos de la comunidad.',
  },
  {
    title: 'Cultural',
    icon: Award,
    description:
      'Promover conferencias, encuentros, espectáculos, actividades culturales, educativas y recreativas.',
  },
  {
    title: 'Institucional',
    icon: HeartHandshake,
    description:
      'Fortalecer los vínculos con otras instituciones, clubes y organizaciones, promoviendo la cooperación y el intercambio de experiencias.',
  },
];

export default function ElClubPage() {
  const s = getSiteSettings();

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Identidad Institucional
          </p>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Quiénes somos
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Trayectoria civil, vocación social y proyección de infraestructura junto al río Paraná
            en la ciudad de Posadas, provincia de Misiones.
          </p>
        </div>
      </section>

      {/* Información Institucional Autorizada */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                  {s.legal_name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  El Club Instituto del Seguro – Misiones es una asociación civil sin fines de lucro
                  con más de seis décadas de presencia institucional en Posadas. Su propósito combina
                  la vida social y recreativa de sus asociados con el resguardo de su patrimonio y la
                  planificación de nuevas infraestructuras para el crecimiento del predio.
                </p>

                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-5 transition-colors hover:border-slate-300">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Denominación
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">{s.legal_name}</dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-5 transition-colors hover:border-slate-300">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Constitución
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">
                      {s.foundation_date}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-5 transition-colors hover:border-slate-300">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Naturaleza jurídica
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">{s.legal_status}</dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-5 transition-colors hover:border-slate-300">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Domicilio legal
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">
                      {s.legal_domicile}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5">
                <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  <img
                    src="/images/club/piscina-vista-rio.jpg"
                    alt="Fotografía real de las instalaciones del Club Instituto del Seguro – Misiones"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="border-t border-slate-200 px-5 py-3.5">
                    <p className="text-xs font-semibold text-[#0B1F3A]">
                      Fotografía real de las instalaciones
                    </p>
                    <p className="text-xs text-slate-500">
                      Sector de piscina y vista ribereña en el predio de Posadas, Misiones.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cuatro Ejes Institucionales */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F6E43]">
                Propósitos Institucionales
              </span>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Cuatro ejes de acción permanente
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AXES.map((axis, idx) => {
              const Icon = axis.icon;
              return (
                <Reveal key={axis.title} delayMs={idx * 90}>
                  <article className="h-full rounded-lg border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0B1F3A] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                      {axis.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{axis.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nuestra Historia — Línea Temporal */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
                Línea Temporal
              </span>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Nuestra historia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Hitos institucionales documentados desde la constitución formal de la asociación.
              </p>

              <ol className="mt-8 space-y-6 border-l-2 border-[#164273]/30 pl-6">
                <li className="relative">
                  <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#164273]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#164273]">
                    6 de abril de 1965
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">
                    Constitución de la Asociación Civil
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Se constituye formalmente la Asociación Civil Club Instituto del Seguro –
                    Misiones, fijando su domicilio legal en la jurisdicción de la ciudad de Posadas,
                    provincia de Misiones.
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#1F6E43]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1F6E43]">
                    Consolidación Institucional
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">
                    Desarrollo social, deportivo y cultural
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Sostenimiento continuo de las instalaciones recreativas, áreas verdes, piscina y
                    espacios de convivencia para asociados y familias en Posadas.
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0B1F3A]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Proyección Actual
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0B1F3A]">
                    Planificación de infraestructura fluvial
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Formulación del proyecto conceptual de muelle fluvial, sectores de amarre y
                    espacio gastronómico para ampliar la capacidad de servicio e integración del Club.
                  </p>
                </li>
              </ol>
            </Reveal>

            {/* Nuestro presente y futuro */}
            <Reveal delayMs={120} className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-8">
                <div className="flex items-center gap-3">
                  <Compass className="h-6 w-6 text-[#164273]" />
                  <h2 className="font-heading text-2xl font-bold text-[#0B1F3A]">
                    Nuestro presente y futuro
                  </h2>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  La visión de crecimiento institucional del Club se apoya en el aprovechamiento
                  planificado de su predio ribereño, la mejora continua de sus instalaciones y la
                  incorporación de nueva infraestructura con estándares técnicos y arquitectónicos.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  El anteproyecto del muelle fluvial representa una iniciativa estratégica orientada a
                  integrar actividad náutica, servicios gastronómicos y espacios recreativos en
                  armonía con la identidad social del Club.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <img
                    src="/images/club/piscina-trampolin.jpg"
                    alt="Piscina y trampolín del Club"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-cover transition-transform duration-300 hover:scale-103"
                  />
                  <img
                    src="/images/club/terraza-solarium.jpg"
                    alt="Terraza solárium del Club"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-cover transition-transform duration-300 hover:scale-103"
                  />
                  <img
                    src="/images/muelle/muelle-aerea-detalle.jpg"
                    alt="Proyección conceptual del muelle fluvial integrado al parque"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-cover transition-transform duration-300 hover:scale-103"
                  />
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/proyecto-muelle"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#164273]"
                  >
                    <Building className="h-4 w-4" />
                    Conocer el Proyecto del Muelle
                  </Link>
                  <Link
                    href="/galeria"
                    className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                  >
                    Ver instalaciones
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
