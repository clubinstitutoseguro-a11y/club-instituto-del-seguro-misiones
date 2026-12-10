import type { Metadata } from 'next';
import Link from 'next/link';
import { Anchor, ArrowRight, CheckCircle2, Compass, Layers, Utensils } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Proyecto del Muelle',
  description:
    'Proyecto de desarrollo del muelle fluvial del Club Instituto del Seguro – Misiones: infraestructura náutica, sectores de amarre y espacio gastronómico con terraza.',
};

const DISTRIBUTION = [
  {
    code: 'A',
    title: 'Plataforma principal',
    desc: 'Constituye el sector longitudinal de circulación y conexión entre los diferentes sectores de amarre y las instalaciones costeras.',
  },
  {
    code: 'B',
    title: 'Área gastronómica',
    desc: 'Incluye un edificio destinado a bar y restaurante, con cocina, depósito, sanitarios y área de atención.',
  },
  {
    code: 'C',
    title: 'Terraza',
    desc: 'Espacio exterior integrado al edificio, destinado a mesas, sillas, recreación y permanencia de visitantes.',
  },
  {
    code: 'D',
    title: 'Sectores de amarre',
    desc: 'Cuatro sectores previstos para embarcaciones de diferentes dimensiones, vinculados mediante pasarelas.',
  },
  {
    code: 'E',
    title: 'Accesos y pasarelas',
    desc: 'Elementos de circulación que conectan la plataforma principal con los sectores de amarre y el predio del Club.',
  },
];

const DIMENSIONS = [
  { label: 'Amarra 1', spec: '21 metros de longitud', detail: 'Destinada a embarcación grande' },
  { label: 'Amarra 2', spec: '8 metros de longitud', detail: 'Destinada a embarcación pequeña' },
  { label: 'Amarra 3', spec: '8 metros de longitud', detail: 'Destinada a embarcación mediana' },
  { label: 'Amarra 4', spec: '6 metros de longitud', detail: 'Destinada a embarcación compacta' },
  {
    label: 'Área gastronómica',
    spec: '12 m × 10 m (aprox.)',
    detail: 'Superficie cubierta conceptual para bar, restaurante y servicios',
  },
  {
    label: 'Terraza exterior',
    spec: 'Integrada al edificio',
    detail: 'Espacio exterior vinculado al salón gastronómico y al frente fluvial',
  },
];

const OBJECTIVES = [
  'Ampliar las instalaciones y servicios del Club.',
  'Generar un nuevo espacio de encuentro.',
  'Incorporar infraestructura para actividades náuticas.',
  'Desarrollar una propuesta gastronómica.',
  'Promover actividades recreativas.',
  'Crear oportunidades de desarrollo económico.',
  'Mejorar el aprovechamiento de las instalaciones.',
];

export default function ProyectoMuellePage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Anteproyecto Conceptual
          </p>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Proyecto de desarrollo del muelle
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Infraestructura fluvial, espacios gastronómicos y recreación.
          </p>
        </div>
      </section>

      {/* Main Visual */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="group overflow-hidden rounded-xl border border-slate-200 bg-[#0B1F3A] shadow-md">
              <img
                src="/images/muelle/muelle-aerea-detalle.jpg"
                alt="Vista aérea conceptual de los cuatro muelles y el paseo costero"
                className="aspect-[16/9] max-h-[560px] w-full object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4 text-xs text-slate-600">
                <span>
                  <strong>Representación visual conceptual:</strong> integración de cuatro sectores de
                  amarre, pasarela longitudinal y parque ribereño.
                </span>
                <span className="rounded bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
                  Documentación preliminar no construida
                </span>
              </div>
            </div>
          </Reveal>

          {/* Concepto General */}
          <Reveal delayMs={80}>
            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                  Concepto integral: infraestructura náutica y gastronomía junto al río
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  El diseño busca integrar infraestructura náutica y servicios gastronómicos en un
                  mismo conjunto arquitectónico y paisajístico, aprovechando el frente ribereño del
                  Club en Posadas para crear un ámbito ordenado de encuentro y recreación.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  La propuesta articula la circulación peatonal sobre una plataforma principal con el
                  acceso controlado a los sectores de amarre y la permanencia en el edificio
                  gastronómico con terraza abierta hacia el río.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-7 lg:col-span-6">
                <h3 className="font-heading text-base font-bold uppercase tracking-wider text-[#164273]">
                  Componentes contemplados en el proyecto
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Plataforma principal de circulación y permanencia',
                    'Cuatro sectores de amarre para embarcaciones',
                    'Pasarelas de conexión',
                    'Estructuras de acceso',
                    'Espacio gastronómico',
                    'Sector de bar y restaurante',
                    'Terraza exterior',
                    'Áreas de circulación y permanencia',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E43]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Distribución General */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
                Arquitectura y Zonificación
              </span>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Distribución general
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DISTRIBUTION.map((item, idx) => (
              <Reveal key={item.code} delayMs={idx * 70}>
                <div className="h-full rounded-lg border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#0B1F3A] text-sm font-bold text-white">
                    {item.code}
                  </span>
                  <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Características y Dimensiones del Plano Conceptual */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F6E43]">
                Documentación Gráfica Conceptual
              </span>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Características del proyecto
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Dimensiones de referencia indicadas en el plano conceptual base del conjunto:
              </p>

              <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0B1F3A] text-xs uppercase tracking-wider text-white">
                    <tr>
                      <th className="px-4 py-3">Sector</th>
                      <th className="px-4 py-3">Dimensión conceptual</th>
                      <th className="px-4 py-3">Destino previsto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {DIMENSIONS.map((row) => (
                      <tr key={row.label} className="transition-colors hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-[#0B1F3A]">{row.label}</td>
                        <td className="px-4 py-3 font-medium text-[#164273]">{row.spec}</td>
                        <td className="px-4 py-3 text-slate-600">{row.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 rounded-lg border border-slate-200 bg-[#F4F6F9] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                  <Layers className="h-4 w-4 text-[#164273]" />
                  <span>Anteproyecto de Complejo Náutico (Alternativa modular 100 × 40 m)</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  La carpeta gráfica también contempla una lámina de anteproyecto de mayor escala
                  con frente de 100 m y desarrollo de 40 m (4.000 m² preliminares), organizada en 5
                  módulos costeros: Bar/Restaurante, Servicios, Servicios Náuticos, Estar/Lounge y
                  Administración.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="space-y-6 lg:col-span-5">
              <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs">
                <img
                  src="/images/muelle/muelle-aerea-frontal.jpg"
                  alt="Vista aérea conceptual del frente costero y los cuatro muelles"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                  Vista aérea conceptual del frente ribereño, parque verde y pasarelas de amarre.
                </div>
              </div>
              <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs">
                <img
                  src="/images/muelle/muelle-atardecer-panoramico.jpg"
                  alt="Vista panorámica al atardecer del muelle sobre el río"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                  Perspectiva panorámica al atardecer sobre el frente fluvial del predio.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Objetivos del Desarrollo */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Visión Estratégica
                </span>
                <h2 className="font-heading mt-2 text-3xl font-bold">Objetivos del desarrollo</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {OBJECTIVES.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2.5 rounded-md border border-white/10 bg-white/5 p-3.5 text-sm text-slate-200 transition-colors hover:bg-white/10"
                    >
                      <Compass className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/5 p-8 lg:col-span-5">
                <div className="flex items-center gap-3 text-emerald-300">
                  <Anchor className="h-5 w-5" />
                  <Utensils className="h-5 w-5" />
                </div>
                <h3 className="font-heading mt-4 text-xl font-bold">
                  Explorá la documentación gráfica y oportunidades
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Accedé al visor técnico interactivo de planos o consultá las áreas previstas para
                  participación e inversión.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/planos"
                    className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
                  >
                    Ir a Planos y Diseño
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/inversiones"
                    className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Oportunidades de Inversión
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
