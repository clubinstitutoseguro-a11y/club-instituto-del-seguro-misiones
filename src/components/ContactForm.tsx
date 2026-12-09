'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const REASONS = [
  'Consulta institucional',
  'Proyecto del muelle',
  'Oportunidades de inversión',
  'Cooperación institucional',
  'Información general',
];

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    interest_type: REASONS[0],
    message: '',
    website: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'contacto' }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || 'No se pudo enviar tu consulta.');
      } else {
        setSuccess(true);
        setForm({
          full_name: '',
          email: '',
          phone: '',
          interest_type: REASONS[0],
          message: '',
          website: '',
        });
      }
    } catch {
      setError('Error de conexión. Intentá nuevamente.');
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#1F6E43]" />
        <h3 className="font-heading mt-4 text-xl font-bold text-[#0B1F3A]">
          Consulta enviada correctamente
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Recibimos tu mensaje en la administración del Club Instituto del Seguro – Misiones.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-6 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#164273]"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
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
          Nombre *
        </label>
        <input
          type="text"
          required
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
          placeholder="Tu nombre y apellido"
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
          Motivo de consulta *
        </label>
        <select
          value={form.interest_type}
          onChange={(e) => setForm({ ...form, interest_type: e.target.value })}
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
        >
          {REASONS.map((r) => (
            <option key={r} value={r}>
              {r}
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
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164273] focus:outline-none"
          placeholder="Escribí tu consulta..."
        />
      </div>

      {error && (
        <p className="rounded-md bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#164273] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Enviando consulta...' : 'Enviar consulta'}
      </button>
    </form>
  );
}
