import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviso de Privacidad y Condiciones de Uso',
  description:
    'Política de privacidad, resguardo documental y condiciones de uso del sitio institucional del Club Instituto del Seguro – Misiones.',
};

export default function PrivacidadPage() {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#164273]">
          Marco Institucional
        </span>
        <h1 className="font-heading mt-2 text-3xl font-bold text-[#0B1F3A] sm:text-4xl">
          Aviso de privacidad y condiciones de uso
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
              1. Tratamiento de datos en formularios
            </h2>
            <p className="mt-2">
              Los datos personales ingresados en los formularios de contacto general y solicitud de
              información para inversores (nombre, organización, correo electrónico, teléfono y
              mensaje) son utilizados exclusivamente por la administración de la Asociación Civil
              Club Instituto del Seguro – Misiones para responder consultas institucionales,
              comerciales o técnicas vinculadas al predio y al proyecto del muelle.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
              2. Resguardo documental y privacidad de asociados
            </h2>
            <p className="mt-2">
              En resguardo de la privacidad institucional y de los datos personales de sus
              asociados, este sitio web no publica padrones, documentos de identidad, domicilios
              particulares ni documentación societaria interna de acceso restringido.
            </p>
          </section>

          <section id="condiciones">
            <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
              3. Condiciones de uso y carácter conceptual de los proyectos
            </h2>
            <p className="mt-2">
              Los planos, dimensiones, renders y descripciones del proyecto de muelle fluvial y sus
              áreas gastronómicas o náuticas tienen carácter preliminar y conceptual. No
              constituyen una obra aprobada, construida ni certificada, ni implican una oferta
              pública de inversión ni garantía de rentabilidad.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
