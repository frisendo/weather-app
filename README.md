# ☀️ El Tiempo — App del tiempo con JavaScript y APIs externas

Proyecto de primer contacto con **JavaScript** y el **consumo de APIs externas**: una app que consulta la API pública de [OpenWeatherMap](https://openweathermap.org/api) y muestra los datos del tiempo actual en pantalla.

## ✅ Funcionalidades

- 🔎 Buscar el tiempo actual de **cualquier ciudad del mundo**.
- 📍 Búsqueda por **geolocalización** del navegador (botón 📍).
- 🌡️ Muestra temperatura, sensación térmica, mín./máx., humedad y viento.
- 🎨 Interfaz responsive en español con iconos del estado del cielo.
- 🛡️ **Manejo de errores**: ciudad no encontrada, fallo de red, API key inválida, límite de peticiones, ubicación denegada y búsqueda vacía.
- 🔐 La **API key está protegida**: se lee de un archivo `.env` que está en `.gitignore` y **nunca se sube a GitHub**.

## 🛠️ Stack

- HTML5, CSS3 y **JavaScript vanilla** (ES Modules, `fetch` con `async/await`).
- [Vite](https://vitejs.dev/) como entorno de desarrollo y build.

## 🚀 Puesta en marcha

### 1. Instalar dependencias

```bash
npm install
```

### 2. Conseguir una API key de OpenWeatherMap (gratis)

1. Crea una cuenta en <https://home.openweathermap.org/users/sign_up>.
2. Una vez dentro, ve al menú **"API keys"**: verás tu clave (tarda unos minutos/horas en activarse).
3. Copia la clave.

### 3. Configurar la clave (sin exponerla)

```bash
# 1. Copia el archivo de ejemplo
cp .env.example .env        # en Windows: copy .env.example .env

# 2. Edita .env y pega tu clave real:
VITE_API_KEY=abcdef123456...
```

El archivo `.env` está listado en `.gitignore`, por lo que Git lo ignora y **nunca se sube al repositorio**. En el repo solo viaja `.env.example` como plantilla.

> ⚠️ Si modificas `.env` con el servidor arrancado, reinícialo (`Ctrl+C` y `npm run dev`) para que Vite recargue la variable.

### 4. Arrancar en desarrollo

```bash
npm run dev
```

Abre la URL que muestra la terminal (normalmente <http://localhost:5173>).

### 5. Build de producción

```bash
npm run build    # genera la carpeta dist/
npm run preview  # sirve el build localmente para comprobarlo
```

## 📦 Despliegue

La forma más sencilla es **Netlify** o **Vercel** (conectan con GitHub y despliegan automáticamente):

1. Sube el repo a GitHub (`.env` quedará fuera gracias al `.gitignore`).
2. Entra en [Netlify](https://app.netlify.com) o [Vercel](https://vercel.com) con tu cuenta de GitHub e importa el repositorio.
3. En la configuración del proyecto:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. En **Environment variables** añade:
   - Nombre: `VITE_API_KEY`
   - Valor: *tu clave de OpenWeatherMap*
5. Despliega. Obtendrás una URL pública tipo `https://tu-app.netlify.app`.

> 🔒 **Nota de seguridad:** con este enfoque la clave no aparece en el código fuente del repo, pero sí viaja dentro del bundle que descarga el navegador (es inevitable en apps 100% frontend). Para proyectos reales, la práctica recomendada es ocultarla detrás de un backend o serverless function que haga de proxy. Para este ejercicio de aprendizaje, además puedes restringir la clave desde el panel de OpenWeatherMap.

## 📁 Estructura del proyecto

```
weather-app/
├── index.html          # Estructura de la página (buscador + tarjeta del tiempo)
├── package.json        # Dependencias y scripts
├── .env.example        # Plantilla de variables de entorno (la real nunca se sube)
├── .gitignore          # Ignora .env, node_modules, dist...
├── public/
│   └── favicon.svg     # Icono de la pestaña
└── src/
    ├── main.js         # Lógica: consumo de la API, errores y renderizado
    └── style.css       # Estilos
```

## 🧠 Conceptos practicados

- Consumo de APIs REST con `fetch` y `async/await`.
- Plantillas de URL y `encodeURIComponent` para parámetros de búsqueda.
- Manejo de errores HTTP (401, 404, 429...) con mensajes claros al usuario.
- Variables de entorno con Vite (`import.meta.env`) para proteger secretos.
- Manipulación del DOM y eventos de formulario.
- Geolocalización del navegador.
- Estados de UI: carga, error y éxito.
