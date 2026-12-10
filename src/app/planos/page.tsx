import type { Metadata } from 'next';
import { AlertCircle, Compass, FileText, Ruler } from 'lucide-react';
import { getBlueprints } from '@/lib/content';
import { BlueprintViewer } from '@/components/BlueprintViewer';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Planos y Diseño Técnico',
  description:
    'Documentación gráfica conceptual, planta general, cortes, elevaciones y organización de amarres del proyecto de muelle del Club Instituto del Seguro – Misiones.',
};

export const dynamic = 'force-dynamic';

const EXPLANATION_BLOCKS: Array<{
  number: string;
  title: string;
  image?: string;
  caption?: string;
  text: string;
}> = [
  {
    number: '01',
    title: 'Vista general y distribución de la infraestructura',
    image: '/images/planos/plano-general-100x40.jpg',
    caption: 'Planta general conceptual — Disposición del frente ribereño y pasarelas.',
    text: 'Organiza longitudinalmente la plataforma principal frente a la ribera, vinculando el edificio gastronómico y los módulos de servicio con las cuatro áreas de amarre y sus pasarelas de conexión.',
  },
  {
    number: '02',
    title: 'Distribución del edificio gastronómico',
    image: '/images/planos/plano-arquitectonico-detalle.jpg',
    caption: 'Zonificación funcional preliminar del sector de bar, restaurante y servicios.',
    text: 'Contempla áreas diferenciadas para cocina, depósito, bar y restaurante, sanitarios, accesos independientes y terraza exterior integrada para mesas y permanencia.',
  },
  {
    number: '03',
    title: 'Vista frontal',
    text: 'Presenta la fachada principal del edificio gastronómico, su acceso franco desde la plataforma, amplios cerramientos vidriados para iluminación natural y relación directa con la terraza.',
  },
  {
    number: '04',
    title: 'Vista lateral',
    text: 'Muestra el desarrollo longitudinal de la edificación en relación con la cota de la plataforma principal, las galerías semicubiertas y la continuidad hacia las pasarelas náuticas.',
  },
  {
    number: '05',
    title: 'Corte arquitectónico',
    image: '/images/planos/plano-tecnico-azul.jpg',
    caption: 'Secciones transversales, estructura de pilotes y niveles referenciales.',
    text: 'Representa la sección transversal del edificio y del muelle, detallando la cubierta inclinada, la estructura portante, las pasarelas A-A y B-B, el encuentro muelle-tierra C-C y los niveles respecto al pelo de agua.',
  },
  {
    number: '06',
    title: 'Distribución de amarres',
    image: '/images/muelle/vista-aerea-100x40.jpg',
    caption: 'Vista aérea conceptual — Disposición de sectores de amarre y pasarelas.',
    text: 'Define cuatro categorías de amarre diferenciadas en el esquema conceptual base: Amarra 1 (21 m, embarcación grande), Amarra 2 (8 m, embarcación pequeña), Amarra 3 (8 m, embarcación mediana) y Amarra 4 (6 m, embarcación compacta).',
  },
];

const LEGEND_ITEMS = [
  { color: 'bg-[#164273]', label: 'Estructura del bar', detail: 'Edificio gastronómico, cocina, sanitarios y apoyo' },
  { color: 'bg-amber-600', label: 'Deck y terraza', detail: 'Superficie exterior de madera tratada y expansión' },
  { color: 'bg-slate-500', label: 'Pasarela y muelle', detail: 'Plataforma longitudinal, accesos y fingers de amarre' },
  { color: 'bg-sky-700', label: 'Área de agua', detail: 'Espejo fluvial y dársena operativa de embarcaciones' },
];

const PENDING_DOCS = [
  'Planos estructurales',
  'Planos de fundaciones',
  'Detalles constructivos',
  'Cortes y elevaciones ejecutivas',
  'Estudios del terreno y lecho fluvial',
  'Estudios hidráulicos y batimétricos',
  'Memoria descriptiva',
  'Especificaciones de materiales',
];

export default function PlanosPage() {
  const blueprints = getBlueprints();

  return (
    <div>
      {/* Header estilo estudio técnico */}
      <section className="border-b border-slate-200 bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <Ruler className="h-4 w-4" />
            <span>Documentación Gráfica y Arquitectura</span>
          </div>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Planos, distribución y diseño del proyecto
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Conocé cómo se organiza la infraestructura propuesta.
          </p>
        </div>
      </section>

      {/* Visor Interactivo de Alta Resolución */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1F3A]">
                Visor técnico interactivo de planos
              </h2>
              <p className="text-sm text-slate-600">
                Ampliá, desplazate por la lámina, consultá sectores específicos o abrí en pantalla
                completa sin recorte ni deformación.
              </p>
            </div>
          </div>

          <BlueprintViewer blueprints={blueprints} />

          {/* Leyenda de Referencias */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
              Leyenda de referencias arquitectónicas
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LEGEND_ITEMS.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className={`mt-1 h-4 w-4 shrink-0 rounded-sm ${item.color}`} />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{item.label}</p>
                    <p className="text-xs text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bloques explicativos ordenados (imagen grande + texto por bloque) */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
              Lectura por Componentes
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
              Explicación de los planos
            </h2>
          </div>

          <div className="mt-12 space-y-14">
            {EXPLANATION_BLOCKS.map((block, idx) => (
              <Reveal key={block.number} delayMs={idx * 60}>
                <article
                  className="grid gap-8 rounded-xl border border-slate-200 bg-[#F4F6F9] p-6 shadow-xs transition-all duration-300 hover:shadow-md sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  {block.image ? (
                    <>
                      <div className={`group lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#0B1F3A]">
                          <img
                            src={block.image}
                            alt={block.title}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-contain transition-transform duration-500 group-hover:scale-103"
                          />
                        </div>
                        {block.caption && (
                          <p className="mt-2 text-xs text-slate-500">{block.caption}</p>
                        )}
                      </div>

                      <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                        <span className="font-mono text-xs font-bold text-[#1F6E43]">
                          BLOQUE {block.number}
                        </span>
                        <h3 className="font-heading mt-2 text-2xl font-bold text-[#0B1F3A]">
                          {block.title}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-slate-600">{block.text}</p>
                      </div>
                    </>
                  ) : (
                    <div className="lg:col-span-12">
                      <span className="font-mono text-xs font-bold text-[#1F6E43]">
                        BLOQUE {block.number}
                      </span>
                      <h3 className="font-heading mt-2 text-2xl font-bold text-[#0B1F3A]">
                        {block.title}
                      </h3>
                      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
                        {block.text}
                      </p>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documentación Técnica y Distinción de Etapas */}
      <section className="bg-[#F4F6F9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
                <Compass className="h-4 w-4" />
                <span>Estado de la Documentación</span>
              </div>
              <h2 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A]">
                Documentación técnica
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                El sitio distingue de manera estricta entre el <strong>diseño conceptual</strong>{' '}
                actualmente disponible y las instancias técnicas posteriores necesarias para una
                eventual ejecución.
              </p>

              <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/70 p-5 text-xs leading-relaxed text-[#0B1F3A]">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E43]" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-[#1F6E43]">
                      Etapa de planificación y desarrollo
                    </p>
                    <p className="mt-1 text-slate-700">
                      La documentación exhibida presenta el diseño conceptual y la organización
                      arquitectónica del conjunto, estableciendo las bases para avanzar hacia el
                      proyecto ejecutivo, los estudios hidráulicos, batimétricos y de suelo, y las
                      instancias de ingeniería y aprobación correspondientes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-[#164273]" />
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                  Espacios preparados para documentación técnica futura
                </h3>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                A medida que avancen las etapas de ingeniería y aprobación, se habilitarán aquí los
                documentos técnicos correspondientes:
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {PENDING_DOCS.map((doc) => (
                  <div
                    key={doc}
                    className="flex items-center justify-between rounded-md border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-slate-700">{doc}</span>
                    <span className="rounded bg-[#164273]/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#164273]">
                      Próxima etapa
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
