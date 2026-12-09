import { getDb } from './db';
import { ensureSeeded } from './seed';

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  category: string;
  image_url: string;
  is_conceptual: number;
  sort_order: number;
  created_at: string;
}

export interface BlueprintItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  image_url: string;
  dimensions_note: string;
  sort_order: number;
  created_at: string;
}

export interface InquiryItem {
  id: number;
  source: 'contacto' | 'inversion';
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  interest_type: string;
  message: string;
  status: 'pendiente' | 'en_revision' | 'respondida' | 'archivada';
  created_at: string;
}

export function getSiteSettings(): Record<string, string> {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT key, value FROM site_settings').all() as Array<{ key: string; value: string }>;
  const result: Record<string, string> = {};
  for (const row of rows) {
    result[row.key] = row.value;
  }
  return result;
}

export function updateSiteSettings(updates: Record<string, string>): void {
  ensureSeeded();
  const db = getDb();
  const stmt = db.prepare(
    `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`
  );
  for (const [k, v] of Object.entries(updates)) {
    stmt.run(k, v);
  }
}

export function getGalleryItems(): GalleryItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT * FROM gallery_items ORDER BY sort_order ASC, id DESC').all() as unknown as GalleryItem[];
  return rows.map((r) => ({ ...r }));
}

export function getBlueprints(): BlueprintItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT * FROM blueprints ORDER BY sort_order ASC, id ASC').all() as unknown as BlueprintItem[];
  return rows.map((r) => ({ ...r }));
}

export function getInquiries(): InquiryItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all() as unknown as InquiryItem[];
  return rows.map((r) => ({ ...r }));
}
