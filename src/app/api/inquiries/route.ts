import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot anti-spam check: silently accept bots without storing
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const source = body.source === 'inversion' ? 'inversion' : 'contacto';
    const fullName = typeof body.full_name === 'string' ? body.full_name.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const interestType = typeof body.interest_type === 'string' ? body.interest_type.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json({ error: 'Ingresá tu nombre y apellido.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json({ error: 'Ingresá un correo electrónico válido.' }, { status: 400 });
    }
    if (phone.length < 6 || phone.length > 40) {
      return NextResponse.json({ error: 'Ingresá un teléfono de contacto válido.' }, { status: 400 });
    }
    if (!interestType) {
      return NextResponse.json({ error: 'Seleccioná el motivo o tipo de interés.' }, { status: 400 });
    }
    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: 'El mensaje debe tener entre 10 y 3000 caracteres.' },
        { status: 400 }
      );
    }

    ensureSeeded();
    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO inquiries (source, full_name, organization, email, phone, interest_type, message)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(source, fullName, organization, email, phone, interestType, message);

    return NextResponse.json(
      { ok: true, id: Number(result.lastInsertRowid) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'No pudimos registrar tu solicitud. Intentá nuevamente.' },
      { status: 500 }
    );
  }
}
