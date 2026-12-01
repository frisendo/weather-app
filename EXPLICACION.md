# 🌤️ Mi App del Tiempo — Explicación del proyecto

Proyecto de primer contacto con **JavaScript** y el **consumo de APIs externas**.
La app consulta la API pública de [OpenWeatherMap](https://openweathermap.org/api) y muestra el tiempo actual de cualquier ciudad.

---

## 1. ¿Qué hace la app?

- El usuario escribe una ciudad (ej: *Madrid*) y pulsa **Buscar**.
- La app llama a la API del tiempo y muestra en pantalla:
  - Temperatura actual y sensación térmica
  - Mínima y máxima
  - Humedad y viento
  - Icono y descripción del cielo (nublado, lluvia...)
- También hay un botón 📍 que usa la **geolocalización** del navegador para mostrar el tiempo de donde estás.

## 2. Herramientas usadas

| Herramienta | Para qué |
|---|---|
| **HTML** | La estructura de la página (buscador, tarjeta del tiempo) |
| **CSS** | Los estilos (diseño responsive, colores, animaciones) |
| **JavaScript** | Toda la lógica: pedir datos a la API y pintarlos |
| **Vite** | Servidor de desarrollo y herramienta de build |
| **OpenWeatherMap** | La API pública que da los datos del tiempo |
| **GitHub** | Dónde está guardado el código |
| **Netlify** | Dónde está desplegada la app (accesible desde internet) |

## 3. Estructura del proyecto

```
weather-app/
├── index.html       → estructura de la página
├── netlify.toml     → configuración para el despliegue
├── package.json     → nombre del proyecto y scripts (npm run dev...)
├── .gitignore       → archivos que Git NO sube (incluido .env)
├── .env.example     → plantilla de la API key (sin la clave real)
├── public/
│   └── favicon.svg  → icono de la pestaña
└── src/
    ├── main.js      → TODA la lógica (API, errores, renderizado)
    └── style.css    → los estilos
```

## 4. ¿Cómo funciona el código? (`src/main.js`)

El flujo es sencillo:

1. El usuario envía el formulario → escucho el evento `submit`.
2. Construyo la **URL de la API** con la ciudad y mi clave:
   ```
   https://api.openweathermap.org/data/2.5/weather?q=Madrid&units=metric&lang=es&appid=MI_CLAVE
   ```
3. Hago la petición con **`fetch`** usando `async/await`.
4. Si la respuesta es correcta (`response.ok`), **normalizo** los datos (me quedo solo con los campos que uso) y los **pinto** en el DOM.
5. Si falla, muestro un **mensaje de error claro** según el caso.

### Manejo de errores

| Código | Qué significa | Qué muestro |
|---|---|---|
| 404 | La ciudad no existe | "No hemos encontrado la ciudad X" |
| 401 | La API key no es válida | "La API key no es válida..." |
| 429 | Demasiadas peticiones | "Has superado el límite..." |
| Fallo de red | Sin internet | "No se pudo conectar..." |
| Búsqueda vacía | El input está en blanco | "Escribe el nombre de una ciudad" |

También hay un estado de **carga** (spinner) mientras llega la respuesta.

## 5. 🔐 ¿Cómo está protegida la API key?

- La clave vive en un archivo llamado **`.env`** en mi ordenador:
  ```
  VITE_API_KEY=mi_clave_secreta
  ```
- El archivo **`.gitignore`** incluye `.env`, así que **Git nunca lo sube a GitHub**.
- En el código la leo con `import.meta.env.VITE_API_KEY` (Vite la inyecta al compilar).
- En GitHub solo está `.env.example`, una plantilla **sin** la clave real.
- En Netlify la clave se configura como **variable de entorno** en el panel, no en el código.

> ⚠️ Nota: al ser una app 100% frontend, la clave viaja en el bundle que descarga el navegador. Para un proyecto real se escondería detrás de un backend o una función serverless.

## 6. 🚀 Despliegue

La app está publicada en **Netlify**:

- **URL:** https://frisendo-weather-app-663.netlify.app
- **Repositorio:** https://github.com/frisendo/weather-app

Pasos que seguí:
1. Subí el código a GitHub (`git push`).
2. Creé el sitio en Netlify con su CLI (`netlify sites:create`).
3. Configuré la variable `VITE_API_KEY` en el panel de Netlify.
4. Desplegué con `netlify deploy --build --prod` (compila y sube la carpeta `dist`).

## 7. 🧠 Lo que he aprendido

- Consumir una **API REST** con `fetch`, `async/await` y `encodeURIComponent`.
- Gestionar **errores HTTP** y dar feedback claro al usuario.
- Proteger **secretos** con variables de entorno y `.gitignore`.
- Usar **Git y GitHub** (commit, push, repositorio remoto).
- **Desplegar** una web real en internet con Netlify.
- Estados de UI: carga, error y éxito.
