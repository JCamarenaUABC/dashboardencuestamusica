# Dashboard · tb_encuesta_musica

Sitio estático (HTML/CSS/JS, sin build) que lee los datos directamente desde
la API REST autogenerada de Supabase (PostgREST) y los muestra en un
dashboard con tema oscuro estilo Supabase.

## 1. Cargar los datos en Supabase

1. Entra a tu proyecto en [supabase.com](https://supabase.com).
2. Ve a **SQL Editor** → pega el contenido de `schema.sql` → **Run**.
   Esto crea la tabla `tb_encuesta_musica`, habilita RLS y agrega una
   política de **lectura pública** (necesaria para que el dashboard,
   usando la `anon key`, pueda leer los datos vía API).
3. Confirma en **Table Editor** que los 16 registros se insertaron.

## 2. Configurar la conexión

1. Ve a **Project Settings → API**.
2. Copia el **Project URL** y la **anon public key**.
3. Ábrelos en `config.js` y reemplaza:

```js
window.SUPABASE_CONFIG = {
  url: "https://TU-PROYECTO.supabase.co",
  anonKey: "TU-ANON-PUBLIC-KEY",
  table: "tb_encuesta_musica",
};
```

## 3. Desplegar en Vercel

Opción A — desde la terminal:

```bash
npm i -g vercel
cd dashboard
vercel
```

Opción B — subiendo la carpeta a un repo de GitHub y luego
"Import Project" en [vercel.com/new](https://vercel.com/new) (Framework
Preset: **Other**, no requiere build command).

## Qué muestra el dashboard

- Tarjetas: total de encuestados, edad promedio general, edad promedio
  hombres, edad promedio mujeres.
- Gráfica de dona: distribución por sexo.
- Gráfica de barras: menciones por género musical (separa respuestas
  múltiples como "POP, REGGAETON" en géneros individuales).
- Tabla con el listado completo y buscador en vivo.

## Notas

- La `anon key` es pública por diseño (así funciona la API de Supabase),
  pero solo permite lo que las políticas RLS autoricen — en este caso,
  únicamente lectura (`select`).
- Si prefieres no exponer lectura pública, se puede cambiar a autenticación
  y ejecutar las consultas desde un backend (por ejemplo una Vercel
  Function) en vez de directo desde el navegador. Puedo ayudarte a
  adaptarlo si lo necesitas.
