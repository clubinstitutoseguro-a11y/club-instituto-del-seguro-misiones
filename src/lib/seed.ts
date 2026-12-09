import { getDb } from './db';
import { hashPassword } from './auth';

let seeded = false;

export function ensureSeeded(): void {
  if (seeded) return;
  const db = getDb();

  // 1. Seed Admin User if none exists
  const adminCount = (db.prepare('SELECT COUNT(*) as c FROM admin_users').get() as { c: number }).c;
  if (adminCount === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@clubinstitutodelseguro.org.ar';
    const password = process.env.ADMIN_PASSWORD || 'ClubSeguro2026!';
    db.prepare('INSERT INTO admin_users (email, password_hash, name) VALUES (?, ?, ?)').run(
      email,
      hashPassword(password),
      'Administración Institucional'
    );
  }

  // 2. Seed Site Settings
  const defaultSettings: Record<string, string> = {
    club_name: 'CLUB INSTITUTO DEL SEGURO – MISIONES',
    legal_name: 'Asociación Civil Club Instituto del Seguro – Misiones',
    foundation_date: '6 de abril de 1965',
    legal_status: 'Asociación civil sin fines de lucro',
    legal_domicile: 'Jurisdicción de Posadas, provincia de Misiones, Argentina',
    logo_url: '/images/logo/logo-club.jpg',
    hero_image_url: '/images/muelle/hero-muelle.jpg',
    hero_eyebrow: 'CLUB INSTITUTO DEL SEGURO – MISIONES',
    hero_title: 'Un espacio para compartir. Una visión para crecer.',
    hero_subtitle: 'Tradición institucional, desarrollo de infraestructura y nuevas oportunidades junto al río.',
    intro_title: 'Una institución con historia y una visión de futuro.',
    intro_text:
      'El Club Instituto del Seguro – Misiones es una institución civil sin fines de lucro, constituida el 6 de abril de 1965 en la ciudad de Posadas. Su finalidad comprende la promoción de actividades sociales, deportivas, culturales y de integración institucional.\n\nSobre esa trayectoria, el Club proyecta nuevas iniciativas de infraestructura y desarrollo, orientadas a ampliar sus espacios de encuentro, recreación y aprovechamiento de sus instalaciones.',
    dock_section_title: 'Un nuevo proyecto de infraestructura fluvial.',
    dock_section_desc:
      'Una propuesta de desarrollo que contempla una plataforma principal, sectores de amarre para distintas embarcaciones y un espacio gastronómico con terraza, concebido para generar un nuevo ámbito de encuentro y recreación.',
    dock_preview_image: '/images/planos/plano-general-100x40.jpg',
    invest_section_title: 'Participá de las oportunidades de desarrollo.',
    invest_section_desc:
      'El proyecto contempla diferentes componentes de infraestructura y actividades económicas potenciales, estructurados para su análisis técnico, comercial e institucional.',
    contact_email: '',
    contact_whatsapp: '',
    contact_instagram: '',
    contact_facebook: '',
    parcel_nomenclature: '0459014018400020011',
    parcel_lat: '-27.354537',
    parcel_lng: '-55.920076',
    parcel_address_ref: 'Predio ribereño sobre calle Almafuerte 8696, Posadas, Misiones',
  };

  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)'
  );
  for (const [key, value] of Object.entries(defaultSettings)) {
    insertSetting.run(key, value);
  }

  // 3. Seed Gallery Items
  const galleryCount = (db.prepare('SELECT COUNT(*) as c FROM gallery_items').get() as { c: number }).c;
  if (galleryCount === 0) {
    const items = [
      {
        title: 'Piscina principal y trampolín del Club',
        description: 'Vista real de la piscina y sector de esparcimiento rodeado de arbolado en el predio de Posadas.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/piscina-trampolin.jpg',
        is_conceptual: 0,
        sort_order: 1,
      },
      {
        title: 'Piscina con vista hacia el río Paraná',
        description: 'Área de piscina, sombrillas de paja y vista abierta hacia la ribera del río Paraná.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/piscina-vista-rio.jpg',
        is_conceptual: 0,
        sort_order: 2,
      },
      {
        title: 'Terraza y solárium del predio',
        description: 'Sector real de terraza y solárium con pisos cerámicos y barandas perimetrales con vista al entorno natural.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/terraza-solarium.jpg',
        is_conceptual: 0,
        sort_order: 3,
      },
      {
        title: 'Vista general de las instalaciones',
        description: 'Fotografía real de las áreas verdes y recreativas existentes en el Club.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/club-1.jpg',
        is_conceptual: 0,
        sort_order: 4,
      },
      {
        title: 'Espacios verdes y recreación',
        description: 'Entorno arbolado y áreas de permanencia para socios y familias.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/club-2.jpg',
        is_conceptual: 0,
        sort_order: 5,
      },
      {
        title: 'Render panorámico del proyecto del muelle',
        description: 'Representación conceptual del complejo náutico al atardecer con sectores de amarre y acceso costero.',
        category: 'Proyecto del muelle',
        image_url: '/images/muelle/hero-muelle.jpg',
        is_conceptual: 1,
        sort_order: 6,
      },
      {
        title: 'Vista aérea conceptual — Frente de 100 m × 40 m',
        description: 'Render aéreo conceptual con implantación de módulos costeros y pasarelas de amarre.',
        category: 'Proyecto del muelle',
        image_url: '/images/muelle/vista-aerea-100x40.jpg',
        is_conceptual: 1,
        sort_order: 7,
      },
      {
        title: 'Piscina y acceso por escaleras',
        description: 'Vista superior de la terraza de acceso, escaleras, sombrillas y piscina del Club.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/piscina-escaleras-1.jpg',
        is_conceptual: 0,
        sort_order: 8,
      },
      {
        title: 'Frente ribereño sobre el río Paraná',
        description: 'Fotografía real de la costa ribereña del predio en Posadas, Misiones.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/costa-rio-parana.jpg',
        is_conceptual: 0,
        sort_order: 9,
      },
      {
        title: 'Jornada recreativa en piscina y solárium',
        description: 'Área de piscina, sombrillas de paja y sector arbolado en actividad social.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/piscina-jornada-recreativa.jpg',
        is_conceptual: 0,
        sort_order: 10,
      },
      {
        title: 'Cancha polideportiva y predio iluminado',
        description: 'Sector deportivo nocturno con iluminación y espacios verdes junto al río.',
        category: 'Instalaciones del Club',
        image_url: '/images/club/cancha-nocturna.jpg',
        is_conceptual: 0,
        sort_order: 11,
      },
      {
        title: 'Plano general del anteproyecto náutico',
        description: 'Lámina conceptual de planta general, elevaciones, secciones y detalles constructivos.',
        category: 'Planos y arquitectura',
        image_url: '/images/planos/plano-general-100x40.jpg',
        is_conceptual: 1,
        sort_order: 10,
      },
      {
        title: 'Plano técnico de planta y elevaciones',
        description: 'Documentación gráfica conceptual en lámina técnica azul con cortes A-A, B-B y C-C.',
        category: 'Planos y arquitectura',
        image_url: '/images/planos/plano-tecnico-azul.jpg',
        is_conceptual: 1,
        sort_order: 11,
      },
    ];

    const stmt = db.prepare(
      'INSERT INTO gallery_items (title, description, category, image_url, is_conceptual, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const item of items) {
      stmt.run(
        item.title,
        item.description,
        item.category,
        item.image_url,
        item.is_conceptual,
        item.sort_order
      );
    }
  }

  // 4. Seed Blueprints
  const bpCount = (db.prepare('SELECT COUNT(*) as c FROM blueprints').get() as { c: number }).c;
  if (bpCount === 0) {
    const blueprints = [
      {
        title: 'Plano General — Complejo Náutico 100 × 40 m',
        subtitle: 'Planta general, elevaciones, secciones y detalles constructivos (Anteproyecto)',
        description:
          'Representación integral del anteproyecto náutico con frente de 100 m y desarrollo de 40 m, cinco módulos costeros (Bar/Restaurante, Servicios, Servicios Náuticos, Estar/Lounge y Administración), pasarela principal y fingers de amarre.',
        category: 'Vista General',
        image_url: '/images/planos/plano-general-100x40.jpg',
        dimensions_note: 'Frente 100,00 m × Desarrollo 40,00 m — Superficie aproximada 4.000 m² (preliminar).',
        sort_order: 1,
      },
      {
        title: 'Lámina Técnica Azul — Planta, Cortes y Detalles',
        subtitle: 'Documentación gráfica conceptual con cuadro de superficies y detalles de pilotes',
        description:
          'Incluye planta general acotada, elevación longitudinal y transversal, secciones A-A (pasarela principal), B-B (finger de amarre), C-C (encuentro muelle-tierra) y detalle constructivo de pilote y entablonado.',
        category: 'Cortes y Detalles',
        image_url: '/images/planos/plano-tecnico-azul.jpg',
        dimensions_note: 'Escala referencial 1:500. Dimensiones sujetas a cálculo estructural y estudios de suelo.',
        sort_order: 2,
      },
      {
        title: 'Plano Arquitectónico y Leyenda de Referencias',
        subtitle: 'Distribución funcional de módulos, pasarelas y defensas de atraque',
        description:
          'Detalle de la organización espacial de los 5 módulos costeros, camino perimetral, acceso terrestre, defensas de atraque y especificaciones generales preliminares.',
        category: 'Distribución Funcional',
        image_url: '/images/planos/plano-arquitectonico-detalle.jpg',
        dimensions_note: 'Módulo 1 Bar/Restaurante: 400 m² aprox. Módulos 2 a 5: 300 m² aprox. c/u.',
        sort_order: 3,
      },
      {
        title: 'Esquema Conceptual Base — 4 Sectores de Amarre',
        subtitle: 'Esquema preliminar de sectores de amarre diferenciados y plataforma de acceso',
        description:
          'Esquema conceptual inicial con plataforma principal de circulación, área gastronómica base (12 m × 10 m) con terraza y cuatro sectores de amarre previstos para embarcaciones de distintas esloras (21 m, 8 m, 8 m y 6 m).',
        category: 'Esquema de Amarres',
        image_url: '/images/planos/plano-conceptual-amarres.png',
        dimensions_note: 'Amarra 1: 21 m | Amarra 2: 8 m | Amarra 3: 8 m | Amarra 4: 6 m | Área gastronómica: 12 m × 10 m.',
        sort_order: 4,
      },
    ];

    const stmt = db.prepare(
      'INSERT INTO blueprints (title, subtitle, description, category, image_url, dimensions_note, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    for (const bp of blueprints) {
      stmt.run(
        bp.title,
        bp.subtitle,
        bp.description,
        bp.category,
        bp.image_url,
        bp.dimensions_note,
        bp.sort_order
      );
    }
  }

  seeded = true;
}
