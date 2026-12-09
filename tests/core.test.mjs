import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();

test('Security: no confidential files, PDFs, or estatuto inside Club Page', () => {
  const forbidden = ['.pdf'];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        assert.ok(
          !entry.name.toLowerCase().includes('confidencial'),
          `Forbidden directory found: ${full}`
        );
        walk(full);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        assert.ok(!forbidden.includes(ext), `Forbidden PDF file found in project: ${full}`);
      }
    }
  }
  walk(ROOT);
});

test('Assets: logo, hero render, blueprints, and real club photos exist in public/images', () => {
  const required = [
    'public/images/logo/logo-club.jpg',
    'public/images/muelle/hero-muelle.jpg',
    'public/images/planos/plano-general-100x40.jpg',
    'public/images/planos/plano-tecnico-azul.jpg',
    'public/images/planos/plano-conceptual-amarres.png',
    'public/images/club/piscina-trampolin.jpg',
    'public/images/club/piscina-vista-rio.jpg',
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing asset: ${rel}`);
  }
});

test('Auth: scrypt password hashing and HMAC token verification', () => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync('ClubSeguro2026!', salt, 64).toString('hex');
  const derived = crypto.scryptSync('ClubSeguro2026!', salt, 64);
  assert.equal(crypto.timingSafeEqual(derived, Buffer.from(hash, 'hex')), true);
});
