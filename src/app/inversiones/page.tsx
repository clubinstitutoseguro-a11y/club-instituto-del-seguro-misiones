import type { Metadata } from 'next';
import Link from 'next/link';
import { Anchor, Building2, FileCheck2, Handshake, HardHat, ShieldAlert } from 'lucide-react';
import { InvestorFormModal } from '@/components/InvestorFormModal';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Inversiones y Oportunidades',
  description:
    'Oportunidades de participación e inversión en el desarrollo de infraestructura fluvial, área gastronómica y servicios náuticos del Club Instituto del Seguro – Misiones.',
};

const DEVELOPMENT_AREAS = [
  {
    code: 'A',
    title: 'Desarrollo gastronómico',
    icon: Building2,
    intro:
      'El área de bar y restaurante se proyecta como una unidad de actividad comercial potencial integrada al frente fluvial.',
    items: [
      'Cocina y sector de elaboración',
      'Área de atención y barra',
      'Salón con mesas interiores',
      'Terraza exterior orientada al río',
      'Servicios gastronómicos para socios y visitantes',
      'Posibles modalidades de explotación comercial',
    ],
  },
  {
    code: 'B',
    title: 'Infraestructura náutica',
    icon: Anchor,
    intro:
      'Los sectores de amarre están concebidos como infraestructura destinada a embarcaciones de distintas dimensiones, sin garantías de ocupación ni ingresos predeterminados.',
    items: [
      'Servicios de amarre según categoría de eslora',
      'Estadías transitorias y operación ordenada',
      'Servicios complementarios en pasarela',
      'Gestión integral de espacios náuticos',
    ],
  },
  {
    code: 'C',
    title: 'Desarrollo de infraestructura',
    icon: HardHat,
    intro:
      'La eventual ejecución del proyecto requiere inversión planificada en etapas técnicas, obra civil y equipamiento.',
    items: [
      'Estudios técnicos previos (suelo, hidráulica, batimetría)',
      'Proyecto ejecutivo y cálculo estructural',
      'Materiales, pilotes, madera tratada y estructura metálica',
      'Mano de obra especializada e instalaciones',
    ],
  },
  {
    code: 'D',
    title: 'Participación y cooperación',
    icon: Handshake,
    intro:
      'Esquemas potenciales de articulación económica e institucional, sujetos a evaluación y aprobación formal de los órganos del Club.',
    items: [
      'Participación institucional en el desarrollo',
      'Acuerdos de cooperación comercial',
      'Convenios de explotación por unidad funcional',
      'Propuestas de colaboración técnica o constructiva',
    ],
  },
];

export default function InversionesPage() {
  return (
    <div>
      {/* Header Corporativo */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Desarrollo Económico e Infraestructura
          </p>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Oportunidades de inversión
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Participación en el desarrollo de infraestructura y servicios.
          </p>
        </div>
      </section>

      {/* Introducción */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                  Unidades de desarrollo económico del proyecto
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  El proyecto contempla distintos componentes de infraestructura y servicios que
                  pueden analizarse de forma modular o conjunta como unidades de desarrollo
                  económico, bajo criterios de seriedad técnica, transparencia institucional y
                  encuadre jurídico apropiado.
                </p>
              </div>
              <div className="group overflow-hidden rounded-xl border border-slate-200 bg-[#0B1F3A] shadow-sm lg:col-span-6">
                <img
                  src="/images/muelle/muelle-aerea-frontal.jpg"
                  alt="Vista aérea conceptual del frente fluvial y sectores de amarre"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DEVELOPMENT_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.code} delayMs={idx * 90}>
                  <article className="h-full rounded-xl border border-slate-200 bg-[#F4F6F9] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#0B1F3A] text-sm font-bold text-white">
                        {area.code}
                      </span>
                      <Icon className="h-6 w-6 text-[#164273]" />
                    </div>
                    <h3 className="font-heading mt-4 text-xl font-bold text-[#0B1F3A]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.intro}</p>
                    <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                      {area.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F6E43]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Propuesta para inversores */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F6E43]">
                <FileCheck2 className="h-4 w-4" />
                <span>Carpeta para Interesados</span>
              </div>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Propuesta para inversores
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Los interesados pueden solicitar una instancia de presentación institucional para
                acceder a la documentación disponible y analizar modalidades de participación:
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Presentación general del proyecto',
                  'Descripción de las áreas de desarrollo',
                  'Información técnica disponible',
                  'Etapas previstas de evaluación y obra',
                  'Información económica cuando esté validada',
                  'Canal directo de contacto institucional',
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-md border border-slate-200 bg-[#F4F6F9] px-3.5 py-2.5 text-xs font-medium text-[#0B1F3A]"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start justify-center gap-4 border-t border-slate-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <p className="text-sm leading-relaxed text-slate-600">
                Completá el formulario institucional para recibir información actualizada o coordinar
                una reunión con la administración del Club.
              </p>
              <InvestorFormModal />
              <Link
                href="/planos"
                className="text-xs font-semibold text-[#164273] underline-offset-4 hover:underline"
              >
                Consultar primero los planos y el diseño conceptual →
              </Link>
            </div>
          </div>

          {/* Aviso obligatorio de Transparencia Financiera */}
          <div
            role="note"
            className="mt-8 rounded-xl border border-slate-300 bg-white p-6 text-slate-700"
          >
            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3A]" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  Transparencia Financiera y Marco Institucional
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Las oportunidades de participación se encuentran sujetas a evaluación
                  institucional, disponibilidad de información, aprobación de los órganos
                  correspondientes y formalización de los instrumentos jurídicos aplicables. La
                  publicación de esta sección no constituye por sí misma una oferta pública de
                  inversión ni una garantía de rentabilidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
