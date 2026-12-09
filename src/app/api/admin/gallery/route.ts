import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const imageUrl = typeof body.image_url === 'string' ? body.image_url.trim() : '';
    const isConceptual = body.is_conceptual ? 1 : 0;

    if (!title || !category || !imageUrl) {
      return NextResponse.json({ error: 'Título, categoría e imagen son obligatorios.' }, { status: 400 });
    }

    ensureSeeded();
    const db = getDb();
    const res = db
      .prepare(
        'INSERT INTO gallery_items (title, description, category, image_url, is_conceptual, sort_order) VALUES (?, ?, ?, ?, ?, 0)'
      )
      .run(title, description, category, imageUrl, isConceptual);

    return NextResponse.json({ ok: true, id: Number(res.lastInsertRowid) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Error al crear elemento de galería.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  const idParam = request.nextUrl.searchParams.get('id');
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  }

  ensureSeeded();
  const db = getDb();
  db.prepare('DELETE FROM gallery_items WHERE id = ?').run(id);
  return NextResponse.json({ ok: true });
}
