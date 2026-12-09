import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';

const VALID_STATUS = new Set(['pendiente', 'en_revision', 'respondida', 'archivada']);

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: number; status?: string };
    const id = Number(body.id);
    const status = typeof body.status === 'string' ? body.status : '';
    if (!Number.isInteger(id) || id <= 0 || !VALID_STATUS.has(status)) {
      return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
    }

    ensureSeeded();
    const db = getDb();
    db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Error al actualizar consulta.' }, { status: 500 });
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
  db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  return NextResponse.json({ ok: true });
}
