import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { updateSiteSettings } from '@/lib/content';

const ALLOWED_KEYS = new Set([
  'logo_url',
  'hero_image_url',
  'hero_eyebrow',
  'hero_title',
  'hero_subtitle',
  'intro_title',
  'intro_text',
  'dock_section_title',
  'dock_section_desc',
  'dock_preview_image',
  'invest_section_title',
  'invest_section_desc',
  'contact_email',
  'contact_whatsapp',
  'contact_instagram',
  'contact_facebook',
]);

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, string> = {};
    for (const [k, v] of Object.entries(body)) {
      if (ALLOWED_KEYS.has(k) && typeof v === 'string') {
        updates[k] = v.trim();
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'Sin cambios válidos.' }, { status: 400 });
    }

    updateSiteSettings(updates);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Error al guardar configuración.' }, { status: 500 });
  }
}
