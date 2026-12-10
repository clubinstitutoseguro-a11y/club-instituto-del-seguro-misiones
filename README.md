# Sitio Web Institucional — Club Instituto del Seguro – Misiones

Plataforma web institucional de la **Asociación Civil Club Instituto del Seguro – Misiones** (Posadas, Misiones, Argentina), orientada a presentar su trayectoria desde el 6 de abril de 1965, sus instalaciones, el anteproyecto conceptual del muelle fluvial con área gastronómica y las oportunidades de participación e inversión.

---

## Stack Tecnológico

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Estilos y UI:** Tailwind CSS v4, Lucide React, sistema de animaciones arquitectónicas (`Reveal` con `IntersectionObserver` y soporte `prefers-reduced-motion`)
- **Base de datos:** SQLite nativo de Node.js (`node:sqlite`, `DatabaseSync`)
- **Autenticación:** Sesiones con cookies `HttpOnly` firmadas (`HMAC-SHA256`) y contraseñas con `scrypt` (`node:crypto`)
- **Mapa interactivo:** Leaflet + OpenStreetMap

---

## Estructura de Páginas

| Ruta | Descripción |
|---|---|
| `/` | Portada panorámica del muelle, presentación institucional, bloques de trayectoria, vista previa del proyecto y acceso a inversiones y contacto. |
| `/el-club` | Quiénes somos: información institucional autorizada, cuatro ejes (Social, Deportivo, Cultural, Institucional), línea temporal desde 1965 y presente/futuro. |
| `/proyecto-muelle` | Concepto integral del anteproyecto, distribución general (A–E), dimensiones conceptuales y objetivos del desarrollo. |
| `/planos` | Visor técnico interactivo de planos (zoom, paneo, pantalla completa, atajos por sector y retorno a vista general), leyenda y bloques explicativos. |
| `/inversiones` | Unidades de desarrollo económico (gastronómico, náutico, infraestructura, cooperación), formulario para inversores y marco de transparencia financiera. |
| `/galeria` | Galería filtrable por categoría con visor Lightbox y distinción explícita entre fotografías reales y renders conceptuales. |
| `/contacto` | Ubicación del predio (calle Almafuerte 8696, Posadas, Misiones), mapa interactivo Leaflet y formulario de consultas. |
| `/privacidad` | Aviso de privacidad y condiciones de uso. |
| `/admin` | Panel administrativo protegido (`/admin/login`) para gestionar portada, logotipo, textos, canales oficiales, galería, planos y bandeja de consultas. |

---

## Ejecución Local

Requisitos: **Node.js >= 22.15** (recomendado Node 24 LTS para soporte nativo de `node:sqlite`).

```powershell
# 1. Instalar dependencias
npm install

# 2. (Opcional) Configurar variables de entorno
copy .env.example .env.local

# 3. Modo desarrollo
npm run dev

# 4. Compilación y ejecución en producción
npm run build
npm run start

# 5. Ejecutar verificaciones automatizadas
npm test
```

- Sitio público: `http://localhost:3000`
- Panel administrativo: `http://localhost:3000/admin` (credenciales por defecto en `.env.example`, configurables mediante `ADMIN_EMAIL`, `ADMIN_PASSWORD` y `AUTH_SECRET`).

---

## Seguridad y Privacidad Documental

- Ningún documento societario interno, padrón de asociados ni dato personal (DNI o domicilio particular) forma parte del repositorio ni del directorio público.
- La carpeta `data/` (base de datos SQLite local), `public/uploads/` y `.env*.local` están excluidas del control de versiones en `.gitignore`.
- `public/robots.txt` bloquea la indexación de `/admin/` y `/api/`.
