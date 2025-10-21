# Matrícula – Gestión de Facultades y Carreras

Aplicación full-stack (NestJS + React) para gestionar facultades y carreras universitarias. Permite crear, listar, actualizar y eliminar registros, verificando reglas de negocio como evitar la eliminación de facultades con carreras asociadas.

## Estructura del repositorio

- `backend/` – API REST construida con NestJS y TypeORM sobre PostgreSQL.
  - `src/facultad` – módulo para gestionar facultades.
  - `src/carrera` – módulo para carreras, enlazado con facultades.
  - `Dockerfile` – imagen multi-stage optimizada para producción.
- `frontend/` – aplicación React + Vite con componentes y hooks para consumir la API.
- `docker-compose.yml` – orquesta base de datos, backend y frontend.

## Requisitos

- Node.js 20+
- Docker y Docker Compose (opcional, recomendado para un entorno homogéneo)

## Puesta en marcha con Docker

1. Crea un archivo `.env` en la raíz (puedes partir de `.env.example` si existe) con las variables:
   ```bash
   POSTGRES_DB=matricula
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_PORT=5432
   BACKEND_PORT=3000
   BACKEND_PUBLIC_URL=http://localhost:3000
   FRONTEND_PORT=5173
   ```
2. Construye y levanta la pila:
   ```bash
   docker compose up --build
   ```
3. Servicios disponibles:
   - Backend NestJS: `http://localhost:3000`
   - Frontend React: `http://localhost:5173`
   - Endpoint de salud: `GET /health`

## Ejecución local sin Docker

### Backend

```bash
cd backend
npm install
npm run start:dev
```

Configura las variables de entorno necesarias (`DB_HOST`, `DB_PORT`, `DB_USERNAME`, etc.) o utiliza un archivo `.env`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El script `dev` iniciará Vite en el puerto configurado en `.env` (por defecto 5173). Ajusta `VITE_API_URL` para apuntar al backend.

## Pruebas manuales

Puedes probar la API con `curl` o cualquier cliente HTTP:

```bash
# Crear una facultad
curl -X POST http://localhost:3000/facultades -H "Content-Type: application/json" \
  -d '{"nombre":"Ingeniería","descripcion":"Facultad de Ingeniería"}'

# Listar carreras
curl http://localhost:3000/carreras
```

El frontend ofrece formularios para las mismas operaciones desde el navegador.

