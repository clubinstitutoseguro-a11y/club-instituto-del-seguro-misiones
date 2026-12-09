'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FileText,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Plus,
  Ruler,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import type { BlueprintItem, GalleryItem, InquiryItem } from '@/lib/content';

interface AdminDashboardProps {
  adminName: string;
  initialSettings: Record<string, string>;
  initialGallery: GalleryItem[];
  initialBlueprints: BlueprintItem[];
  initialInquiries: InquiryItem[];
}

type Tab = 'contenido' | 'galeria' | 'planos' | 'consultas';

export function AdminDashboard({
  adminName,
  initialSettings,
  initialGallery,
  initialBlueprints,
  initialInquiries,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('contenido');
  const [settings, setSettings] = useState(initialSettings);
  const [gallery, setGallery] = useState(initialGallery);
  const [blueprints, setBlueprints] = useState(initialBlueprints);
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [notice, setNotice] = useState('');

  const [newGallery, setNewGallery] = useState({
    title: '',
    description: '',
    category: 'Instalaciones del Club',
    image_url: '',
    is_conceptual: false,
  });

  const [newBlueprint, setNewBlueprint] = useState({
    title: '',
    subtitle: '',
    description: '',
    category: 'Vista General',
    image_url: '',
    dimensions_note: '',
  });

  function showNotice(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  }

  async function uploadImage(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      showNotice(data.error || 'Error al subir archivo.');
      return null;
    }
    return data.url;
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      showNotice('Configuración institucional guardada.');
      router.refresh();
    } else {
      showNotice('No se pudo guardar la configuración.');
    }
  }

  async function addGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newGallery),
    });
    const data = (await res.json()) as { ok?: boolean; id?: number; error?: string };
    if (res.ok && data.id) {
      setGallery([
        {
          id: data.id,
          ...newGallery,
          is_conceptual: newGallery.is_conceptual ? 1 : 0,
          sort_order: 0,
          created_at: new Date().toISOString(),
        },
        ...gallery,
      ]);
      setNewGallery({
        title: '',
        description: '',
        category: 'Instalaciones del Club',
        image_url: '',
        is_conceptual: false,
      });
      showNotice('Elemento agregado a la galería.');
    } else {
      showNotice(data.error || 'Error al agregar elemento.');
    }
  }

  async function deleteGalleryItem(id: number) {
    const res = await fetch(`/api/admin/gallery?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setGallery(gallery.filter((g) => g.id !== id));
      showNotice('Elemento eliminado.');
    }
  }

  async function addBlueprint(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/blueprints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBlueprint),
    });
    const data = (await res.json()) as { ok?: boolean; id?: number; error?: string };
    if (res.ok && data.id) {
      setBlueprints([
        ...blueprints,
        {
          id: data.id,
          ...newBlueprint,
          sort_order: 0,
          created_at: new Date().toISOString(),
        },
      ]);
      setNewBlueprint({
        title: '',
        subtitle: '',
        description: '',
        category: 'Vista General',
        image_url: '',
        dimensions_note: '',
      });
      showNotice('Plano incorporado.');
    } else {
      showNotice(data.error || 'Error al incorporar plano.');
    }
  }

  async function deleteBlueprint(id: number) {
    const res = await fetch(`/api/admin/blueprints?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setBlueprints(blueprints.filter((b) => b.id !== id));
      showNotice('Plano eliminado.');
    }
  }

  async function updateInquiryStatus(id: number, status: InquiryItem['status']) {
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setInquiries(inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
      showNotice('Estado de consulta actualizado.');
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-[#0B1F3A] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Club Instituto del Seguro – Misiones
            </p>
            <h1 className="font-heading text-lg font-bold">
              Panel Administrativo · {adminName}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-md border border-white/30 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
            >
              Ver sitio público
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {notice && (
          <div className="mb-6 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            {notice}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {[
            { id: 'contenido', label: 'Portada, Logo y Textos', icon: FileText },
            { id: 'galeria', label: `Galería (${gallery.length})`, icon: ImageIcon },
            { id: 'planos', label: `Planos (${blueprints.length})`, icon: Ruler },
            { id: 'consultas', label: `Consultas e Inversores (${inquiries.length})`, icon: Inbox },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as Tab)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                  tab === t.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONTENIDO Y PORTADA */}
        {tab === 'contenido' && (
          <form
            onSubmit={saveSettings}
            className="mt-6 space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <h2 className="font-heading text-xl font-bold text-[#0B1F3A]">
              Gestión de Portada, Logotipo, Textos y Contacto
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  URL del Logotipo
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={settings.logo_url || ''}
                    onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5" />
                    Subir
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await uploadImage(f);
                          if (url) setSettings({ ...settings, logo_url: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Fotografía de Portada (Hero)
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={settings.hero_image_url || ''}
                    onChange={(e) => setSettings({ ...settings, hero_image_url: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5" />
                    Subir
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await uploadImage(f);
                          if (url) setSettings({ ...settings, hero_image_url: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Título Principal (Hero)
                </label>
                <input
                  type="text"
                  value={settings.hero_title || ''}
                  onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Subtítulo (Hero)
                </label>
                <input
                  type="text"
                  value={settings.hero_subtitle || ''}
                  onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Presentación Institucional (Inicio)
              </label>
              <textarea
                rows={4}
                value={settings.intro_text || ''}
                onChange={(e) => setSettings({ ...settings, intro_text: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Descripción Proyecto del Muelle (Inicio)
                </label>
                <textarea
                  rows={3}
                  value={settings.dock_section_desc || ''}
                  onChange={(e) => setSettings({ ...settings, dock_section_desc: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Descripción Inversiones (Inicio)
                </label>
                <textarea
                  rows={3}
                  value={settings.invest_section_desc || ''}
                  onChange={(e) => setSettings({ ...settings, invest_section_desc: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 border-t border-slate-200 pt-5 md:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Email oficial
                </label>
                <input
                  type="email"
                  value={settings.contact_email || ''}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  placeholder="contacto@..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Link WhatsApp oficial
                </label>
                <input
                  type="url"
                  value={settings.contact_whatsapp || ''}
                  onChange={(e) => setSettings({ ...settings, contact_whatsapp: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  placeholder="https://wa.me/..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Instagram oficial
                </label>
                <input
                  type="url"
                  value={settings.contact_instagram || ''}
                  onChange={(e) => setSettings({ ...settings, contact_instagram: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Facebook oficial
                </label>
                <input
                  type="url"
                  value={settings.contact_facebook || ''}
                  onChange={(e) => setSettings({ ...settings, contact_facebook: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#164273]"
            >
              <Save className="h-4 w-4" />
              Guardar cambios
            </button>
          </form>
        )}

        {/* TAB 2: GALERÍA */}
        {tab === 'galeria' && (
          <div className="mt-6 space-y-6">
            <form
              onSubmit={addGalleryItem}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
                Incorporar fotografía o render a la galería
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Título"
                  value={newGallery.title}
                  onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={newGallery.category}
                  onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })}
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {[
                    'Instalaciones del Club',
                    'Proyecto del muelle',
                    'Planos y arquitectura',
                    'Espacios gastronómicos',
                    'Infraestructura náutica',
                    'Avances de obra',
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="URL de imagen o subir archivo"
                    value={newGallery.image_url}
                    onChange={(e) => setNewGallery({ ...newGallery, image_url: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await uploadImage(f);
                          if (url) setNewGallery({ ...newGallery, image_url: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <input
                  type="text"
                  placeholder="Descripción breve"
                  value={newGallery.description}
                  onChange={(e) => setNewGallery({ ...newGallery, description: e.target.value })}
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={newGallery.is_conceptual}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, is_conceptual: e.target.checked })
                    }
                  />
                  Es render / representación conceptual
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#164273]"
                >
                  <Plus className="h-4 w-4" />
                  Agregar
                </button>
              </div>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-14 w-20 shrink-0 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0B1F3A]">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(item.id)}
                    className="rounded p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Eliminar ${item.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PLANOS */}
        {tab === 'planos' && (
          <div className="mt-6 space-y-6">
            <form
              onSubmit={addBlueprint}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h2 className="font-heading text-lg font-bold text-[#0B1F3A]">
                Incorporar lámina o documento técnico público
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Título del plano"
                  value={newBlueprint.title}
                  onChange={(e) => setNewBlueprint({ ...newBlueprint, title: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Categoría (ej. Vista General, Cortes)"
                  required
                  value={newBlueprint.category}
                  onChange={(e) => setNewBlueprint({ ...newBlueprint, category: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Subtítulo"
                  value={newBlueprint.subtitle}
                  onChange={(e) => setNewBlueprint({ ...newBlueprint, subtitle: e.target.value })}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="URL de imagen del plano"
                    value={newBlueprint.image_url}
                    onChange={(e) => setNewBlueprint({ ...newBlueprint, image_url: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await uploadImage(f);
                          if (url) setNewBlueprint({ ...newBlueprint, image_url: url });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Nota de dimensiones referenciales"
                  value={newBlueprint.dimensions_note}
                  onChange={(e) =>
                    setNewBlueprint({ ...newBlueprint, dimensions_note: e.target.value })
                  }
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#164273]"
                >
                  <Plus className="h-4 w-4" />
                  Agregar plano
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {blueprints.map((bp) => (
                <div
                  key={bp.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0B1F3A]">{bp.title}</p>
                    <p className="text-xs text-slate-500">
                      {bp.category} · {bp.dimensions_note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBlueprint(bp.id)}
                    className="rounded p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Eliminar ${bp.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONSULTAS E INVERSORES */}
        {tab === 'consultas' && (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                Aún no se recibieron consultas desde los formularios públicos.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-bold uppercase ${
                            inq.source === 'inversion'
                              ? 'bg-[#0B1F3A] text-emerald-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {inq.source === 'inversion' ? 'Inversor' : 'Contacto'}
                        </span>
                        <span className="text-xs font-semibold text-[#164273]">
                          {inq.interest_type}
                        </span>
                        <span className="text-xs text-slate-400">{inq.created_at}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#0B1F3A]">
                        {inq.full_name}
                        {inq.organization ? ` · ${inq.organization}` : ''}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {inq.email} · {inq.phone}
                      </p>
                    </div>

                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as InquiryItem['status'])
                      }
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="en_revision">En revisión</option>
                      <option value="respondida">Respondida</option>
                      <option value="archivada">Archivada</option>
                    </select>
                  </div>
                  <p className="mt-3 rounded-md bg-[#F4F6F9] p-3 text-sm text-slate-700">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
