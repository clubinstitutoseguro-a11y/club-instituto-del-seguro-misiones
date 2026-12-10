import type { Metadata } from 'next';
import { Building2, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { getSiteSettings } from '@/lib/content';
import { ClubMap } from '@/components/ClubMap';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto y Ubicación',
  description:
    'Contactate con el Club Instituto del Seguro – Misiones en Posadas, provincia de Misiones, Argentina. Ubicación verificada del predio y formulario institucional.',
};

export const dynamic = 'force-dynamic';

export default function ContactoPage() {
  const s = getSiteSettings();
  const lat = Number(s.parcel_lat || '-27.354537');
  const lng = Number(s.parcel_lng || '-55.920076');

  const hasOfficialChannels =
    Boolean(s.contact_email) ||
    Boolean(s.contact_whatsapp) ||
    Boolean(s.contact_instagram) ||
    Boolean(s.contact_facebook);

  return (
    <div>
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Atención Institucional
          </p>
          <h1 className="font-heading animate-fade-up-delay-1 mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Contactate con el Club
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Posadas, provincia de Misiones, Argentina. Canal directo para consultas institucionales,
            proyecto del muelle y oportunidades de participación.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Columna izquierda: Datos institucionales y mapa */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#164273]" />
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      {s.legal_name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Ciudad: Posadas · Provincia: Misiones · Argentina
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E43]" />
                    <div>
                      <p>
                        <strong>Ubicación del predio:</strong> {s.parcel_address_ref}.
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Domicilio legal institucional: {s.legal_domicile}.
                      </p>
                    </div>
                  </div>
                </div>

                {hasOfficialChannels && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
                    {s.contact_whatsapp && (
                      <a
                        href={s.contact_whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-[#1F6E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#185735]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp Oficial
                      </a>
                    )}
                    {s.contact_email && (
                      <a
                        href={`mailto:${s.contact_email}`}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <Mail className="h-4 w-4" />
                        {s.contact_email}
                      </a>
                    )}
                    {s.contact_instagram && (
                      <a
                        href={s.contact_instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <Globe className="h-4 w-4" />
                        Instagram
                      </a>
                    )}
                    {s.contact_facebook && (
                      <a
                        href={s.contact_facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <Globe className="h-4 w-4" />
                        Facebook
                      </a>
                    )}
                  </div>
                )}
              </div>

              <ClubMap
                lat={lat}
                lng={lng}
                nomenclature={s.parcel_nomenclature || '0459014018400020011'}
                addressRef={s.parcel_address_ref || 'Posadas, Misiones'}
              />
            </div>

            {/* Columna derecha: Formulario */}
            <div className="lg:col-span-6">
              <h2 className="font-heading mb-4 text-2xl font-bold text-[#0B1F3A]">
                Enviar una consulta
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
