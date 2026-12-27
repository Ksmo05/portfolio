# Portfolio Monorepo

Este repositorio queda organizado como un monorepo simple con dos aplicaciones separadas:

- `apps/web`: frontend Next.js App Router + TypeScript + Tailwind para desplegar en Vercel
- `apps/api`: backend FastAPI + SQLite + templates/static para desplegar en Render

## Estructura

```text
PORTFOLIO/
  apps/
    web/
      src/
      public/
      package.json
      package-lock.json
      next.config.ts
      middleware.ts
      postcss.config.mjs
      eslint.config.mjs
      next-env.d.ts
      tsconfig.json

    api/
      app.py
      requirements.txt
      runtime.txt
      templates/
      static/
      .env
      .env.example
      ai_portfolio_inbox.db

  .gitignore
  README.md
```

## Frontend local

Desde [apps/web](apps/web):

```bash
npm ci
npm run dev
```

El frontend espera `NEXT_PUBLIC_INBOX_API_URL` apuntando a la base del backend FastAPI, por ejemplo:

```bash
NEXT_PUBLIC_INBOX_API_URL=http://127.0.0.1:8000
```

## Backend local

Desde [apps/api](apps/api), con Python 3.12 y una base de desarrollo independiente:

```bash
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
uvicorn app:app --reload
```

URLs locales:

- Frontend: [http://127.0.0.1:3000](http://127.0.0.1:3000)
- Backend: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- Dashboard FastAPI: [http://127.0.0.1:8000/](http://127.0.0.1:8000/) (`/dashboard` redirige aquí).

## Contenido y pruebas

- Los artículos bilingües de [src/content/blog](apps/web/src/content/blog) comparten el nombre de archivo. El blog, el sitemap y los enlaces usan ese nombre como slug. `draft: true` excluye un texto de la web, no de Git: conserva borradores privados y documentos internos fuera del repositorio.
- `featuredProject` identifica el proyecto destacado en Inicio, Proyectos y Blog. `featuredImage` apunta a una imagen común en `public/blog`; `featuredImageAlt` describe la imagen en cada idioma. El artículo es la única página de detalle del caso.
- En `apps/web`: `npm run lint` y `npm run build`. En `apps/api`: `python -m unittest -v test_chat_metrics`. Las pruebas usan SQLite temporal y sustituyen las integraciones externas.
- Para comprobar el caso, abre `/es/blog/procurement-supplier-support` y `/en/blog/procurement-supplier-support`. Prueba las preguntas en local: el chat debe registrar el tema en `view_projects` sin incrementar WhatsApp.

## Acceso al dashboard

El dashboard usa autenticación HTTP Basic. Define estas dos variables **solo en el servidor FastAPI** (local: `apps/api/.env`; Render: servicio de la API, apartado Environment):

- `DASHBOARD_USERNAME`: identificador ASCII sin dos puntos.
- `DASHBOARD_PASSWORD`: contraseña aleatoria y exclusiva. Genera al menos 32 caracteres ASCII en tu gestor de contraseñas.

No uses variables `NEXT_PUBLIC_*`, ni guardes valores en Git, URLs o Vercel. Usa HTTPS excepto en pruebas locales en la interfaz de loopback. El navegador pide las credenciales al abrir `/`; usa una ventana privada y ciérrala al terminar en equipos compartidos. Para rotarlas, cambia las variables y reinicia el servicio.

Sin configuración válida, la zona privada devuelve 503. Con configuración y sin credenciales correctas devuelve 401. Solo `POST /api/inbox`, su preflight y `GET` o `HEAD /health` son públicos. `/health` informa del estado y la hora; el diagnóstico completo se consulta en `/api/debug/health` con autenticación. Los datos del panel y las exportaciones se leen desde el mismo origen, no desde el frontend de Vercel.

## Deploy

Antes de publicar, configurar las dos variables del dashboard en Render. Comprobar que `/health` sigue siendo el health check, que el chat responde sin autenticación y que la lectura de mensajes y los informes exigen identificación.

Con autorización, publicar primero la web con el artículo y después la API que lo enlaza. Validar los enlaces y la persistencia en un entorno de prueba. Para revertir, mantener el control de acceso de la API y restaurar la versión anterior de la web sin reemplazar la base de datos. No volver a exponer una versión antigua del backend sin protección equivalente.

- Vercel root directory: `apps/web`
- Render root directory: `apps/api`

### Vercel

- Root directory: `apps/web`
- Build command: `npm run build`
- Install command: `npm install`
- Variable obligatoria:

```bash
NEXT_PUBLIC_INBOX_API_URL=https://portfolio-api-u2xb.onrender.com
```

### Render

- Root directory: `apps/api`
- Build command: `pip install -r requirements.txt`
- Start command:

```bash
uvicorn app:app --host 0.0.0.0 --port $PORT
```

- Health check:

```bash
/health
```

- Variables recomendadas para produccion:

```bash
APP_BASE_URL=https://carlossm.com
ALLOWED_ORIGINS=https://carlossm.com,https://www.carlossm.com
DATABASE_PATH=/var/data/ai_portfolio_inbox.db
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-4.1-mini
GA4_PROPERTY_ID=...
GOOGLE_SERVICE_ACCOUNT_JSON=...
RESEND_API_KEY=...
RESEND_FROM_EMAIL=...
OWNER_EMAIL=c.sanmiguelortega@gmail.com
```

- Si usas disco persistente de Render, `DATABASE_PATH` debe apuntar al mount path real del disk, no a un archivo efimero del contenedor.

## Notas

- El backend resuelve `templates/`, `static/`, `.env` y la base SQLite de forma relativa a `apps/api/app.py`.
- El chat de Next.js envía mensajes a `/api/inbox`. El dashboard de FastAPI consulta `/api/dashboard/messages`, `/api/dashboard/analytics` y `/api/messages`.
- Artefactos locales de runtime como `.next`, `.venv`, `__pycache__` y `node_modules` no deben versionarse.
