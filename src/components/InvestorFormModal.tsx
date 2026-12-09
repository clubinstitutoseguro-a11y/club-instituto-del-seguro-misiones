'use client';

import { useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';

const INTEREST_OPTIONS = [
  'Desarrollo gastronómico',
  'Infraestructura náutica',
  'Construcción e infraestructura',
  'Cooperación institucional',
  'Inversión general',
  'Otro',
];

export function InvestorFormModal() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    organization: '',
    email: '',
    phone: '',
    interest_type: INTEREST_OPTIONS[0],
    message: '',
    website: '', // honeypot
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'inversion' }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || 'Ocurrió un error al enviar la solicitud.');
      } else {
        setSuccess(true);
        setForm({
          full_name: '',
          organization: '',
          email: '',
          phone: '',
          interest_type: INTEREST_OPTIONS[0],
          message: '',
          website: '',
        });
      }
    } catch {
      setError('Error de conexión. Verificá tu red e intentá nuevamente.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSuccess(false);
          setError('');
          setOpen(true);
        }}
        className="inline-flex items-center justify-center rounded-md bg-[#0B1F3A] px-6 py-4 text-sm font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#164273]"
      >
        SOLICITAR INFORMACIÓN PARA INVERSORES
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="investor-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1F6E43]">
                  Canal Institucional para Inversores
                </p>
                <h2 id="investor-modal-title" className="font-heading mt-1 text-xl font-bold text-[#0B1F3A]">
                  Solicitar información del proyecto
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                aria-label="Cerrar formulario"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {success ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#1F6E43]" />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1F3A]">
                  Solicitud registrada correctamente
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Tu consulta fue enviada al área de administración institucional del Club Instituto
                  del Seguro – Misiones. Nos pondremos en contacto por los canales indicados.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-6 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#164273]"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Nombre y apellido *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                    placeholder="Nombre completo"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Empresa u organización (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                    placeholder="Razón social o institución"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                      placeholder="+54 9 376 ..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Tipo de interés *
                  </label>
                  <select
                    value={form.interest_type}
                    onChange={(e) => setForm({ ...form, interest_type: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Mensaje *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
                    placeholder="Describí brevemente tu interés, consulta o propuesta..."
                  />
                </div>

                {error && (
                  <p className="rounded-md bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#164273] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Enviando...' : 'Enviar solicitud'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
