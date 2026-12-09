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
    const subtitle = typeof body.subtitle === 'string' ? body.subtitle.trim() : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const imageUrl = typeof body.image_url === 'string' ? body.image_url.trim() : '';
    const dimensionsNote = typeof body.dimensions_note === 'string' ? body.dimensions_note.trim() : '';

    if (!title || !category || !imageUrl) {
      return NextResponse.json({ error: 'Título, categoría e imagen son obligatorios.' }, { status: 400 });
    }

    ensureSeeded();
    const db = getDb();
    const res = db
      .prepare(
        'INSERT INTO blueprints (title, subtitle, description, category, image_url, dimensions_note, sort_order) VALUES (?, ?, ?, ?, ?, ?, 0)'
      )
      .run(title, subtitle, description, category, imageUrl, dimensionsNote);

    return NextResponse.json({ ok: true, id: Number(res.lastInsertRowid) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Error al registrar plano.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  const id = Number(request.nextUrl.searchParams.get('id'));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  }

  ensureSeeded();
  const db = getDb();
  db.prepare('DELETE FROM blueprints WHERE id = ?').run(id);
  return NextResponse.json({ ok: true });
}
