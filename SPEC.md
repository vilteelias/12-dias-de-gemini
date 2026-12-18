# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a los usuarios escribir y enviar una carta al Polo Norte y recibir de inmediato una respuesta personalizada de Santa Claus en formato de postal, además de consultar las cartas enviadas recientemente.

Está pensada como base lista para producción en **Google Cloud Run**, con una arquitectura limpia y desacoplada para evolucionar fácilmente hacia respuestas generadas por IA y almacenamiento persistente.

---

## 2. Stack técnico

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`)
- **Lenguaje:** TypeScript `^5`
- **UI y Estilos:** React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Linting:** ESLint `^10` (`eslint-config-next`)
- **Runtime / Contenedor:** Node.js 22 (`node:22-alpine` en Docker multi-etapa)
- **Plataforma de despliegue:** Google Cloud Run (puerto `8080`, host `0.0.0.0`)

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Panel izquierdo con diseño responsivo en dos columnas en escritorio y apilado en móvil.
- Campos:
  - **Tu nombre** (requerido, hasta 80 caracteres).
  - **Tu ciudad** (requerido, hasta 80 caracteres).
  - **Tu carta para Santa** (requerido, límite de **500 caracteres** con contador en vivo).
- **Chips de sugerencias rápidas:** botones que rellenan o complementan el texto de la carta respetando el límite de 500 caracteres.
- **Botón "Enviar carta al Polo Norte":** deshabilita envíos duplicados y muestra el estado de carga `"Los elfos están entregando tu carta..."`.
- Validación en cliente y visualización clara de errores devueltos por la API.

### Postal de Santa (`src/app/page.tsx`, `src/lib/santa.ts`, `src/app/api/carta/route.ts`)
- Al enviar la carta mediante `POST /api/carta`:
  - El servidor valida que `nombre`, `ciudad` y `carta` no estén vacíos y que `carta` no exceda los 500 caracteres.
  - Se genera la respuesta mediante `generarRespuesta({ nombre, ciudad, carta })`, eligiendo entre 4 plantillas festivas en español que incorporan el nombre, la ciudad, agradecimientos y menciones a los elfos, Rodolfo y el trineo.
- En el panel derecho (**Buzón Postal Navideño**), la pestaña **Postal de Santa** muestra la respuesta en formato de postal con borde aéreo navideño (`.airmail-border`), matasellos del Polo Norte, destinatario, ciudad y fecha.

### Cartas recientes (`src/app/page.tsx`, `src/app/api/carta/route.ts`)
- La pestaña **Cartas recientes** consulta `GET /api/carta` al cargar la página, al abrir la pestaña y después de cada envío exitoso.
- Lista las cartas almacenadas en memoria (ordenadas de la más reciente a la más antigua) mostrando autor, ciudad, fecha, texto de la carta y un acceso `"Ver postal de Santa →"` para abrir su postal en la pestaña principal.

---

## 4. Estructura de archivos

```text
la-correspondencia-de-santa/
├── Dockerfile                  # Build multi-etapa para Cloud Run (puerto 8080, 0.0.0.0)
├── .dockerignore               # Excluye node_modules, .next, .git, .env*, etc.
├── .gcloudignore               # Excluye archivos locales al desplegar con gcloud
├── .gitignore                  # Configuración estándar Next.js (.env*, .next, node_modules)
├── next.config.ts              # Configuración Next.js con output: "standalone"
├── package.json                # Dependencias y scripts (dev, build, start, lint)
├── tsconfig.json               # Configuración TypeScript
├── SPEC.md                     # Especificación técnica del proyecto
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts    # Endpoints GET y POST /api/carta
    │   ├── globals.css         # Estilos base Tailwind y clase .airmail-border
    │   ├── layout.tsx          # Layout raíz en español (lang="es") y metadata
    │   └── page.tsx            # Interfaz principal de dos paneles
    └── lib/
        └── santa.ts            # Tipos, generarRespuesta() y store en memoria
```

---

## 5. Cómo correr en local

### Modo desarrollo
```bash
npm install
npm run dev
```
Abrir `http://localhost:3000`.

### Verificación de tipos, linter y compilación de producción
```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Modo producción standalone (simulando Cloud Run en puerto 8080)
Después de ejecutar `npm run build`, copiar los estáticos al directorio standalone y arrancar `server.js`:

**En PowerShell (Windows):**
```powershell
Copy-Item -Recurse -Force public .next\standalone\public
Copy-Item -Recurse -Force .next\static .next\standalone\.next\static
$env:PORT = "8080"
$env:HOSTNAME = "0.0.0.0"
node .next\standalone\server.js
```

**En Bash (Linux/macOS):**
```bash
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

---

## 6. Cómo desplegar en Cloud Run

Requisitos previos: tener `gcloud` autenticado, un proyecto seleccionado y las APIs habilitadas (`run.googleapis.com`, `cloudbuild.googleapis.com`, `artifactregistry.googleapis.com`).

Desde la raíz del proyecto:

```bash
gcloud run deploy la-correspondencia-de-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

Cloud Build utilizará automáticamente el `Dockerfile` y respetará `.gcloudignore` / `.dockerignore`, construyendo la imagen `standalone` y exponiéndola en el puerto `8080`.

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas por ahora:** `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` utiliza plantillas locales en español para evitar dependencias de APIs externas o claves secretas en esta primera etapa, manteniendo una firma aislada para facilitar su reemplazo posterior.
- **Almacenamiento en memoria:** las cartas recientes se guardan en un arreglo en memoria del servidor (`globalThis.__santaCartasStore`, con un máximo de 30 entradas recientes). Esto simplifica el despliegue inicial sin base de datos, sabiendo que los datos son efímeros y se reinician si la instancia de Cloud Run escala a cero o se redespliega.
- **Fuentes del sistema en lugar de fuentes remotas:** en `src/app/layout.tsx` y `src/app/globals.css` se usan pilas de fuentes del sistema (`ui-sans-serif`, `ui-monospace`, `font-serif`) en lugar de `next/font/google`, permitiendo que `next build` funcione sin conexión a internet ni proxies durante la compilación.
- **Salida `standalone` en Next.js:** habilitada en `next.config.ts` para reducir drásticamente el tamaño de la imagen Docker final ejecutando `node server.js` con un usuario no-root (`nextjs`).

---

## 8. Pendientes

- **Conectar un modelo de IA para las respuestas de Santa:** reemplazar la implementación actual de `generarRespuesta` en `src/lib/santa.ts` por una llamada asíncrona a un LLM (por ejemplo, Gemini API / Vertex AI) usando variables de entorno seguras en Cloud Run o Secret Manager.
- **Guardar las cartas de forma permanente:** migrar el store en memoria (`guardarCarta` / `obtenerCartasRecientes` en `src/lib/santa.ts`) a una base de datos persistente (por ejemplo, Cloud Firestore, PostgreSQL en Cloud SQL o Supabase).
- **Moderación y control de abuso:** añadir filtros de contenido y rate limiting antes de abrir el envío con IA al público general.
- **Pruebas automatizadas:** agregar tests unitarios para `generarRespuesta` y pruebas de integración para `/api/carta`.
