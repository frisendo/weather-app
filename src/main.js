/**
 * main.js
 * Punto de entrada de la app: gestiona el formulario de búsqueda,
 * consume la API de OpenWeatherMap y pinta los datos en pantalla.
 */

// ====== CONFIGURACIÓN ======
// La API key se lee de las variables de entorno (.env) y nunca está
// escrita en el código fuente, por lo que no se sube a GitHub.
const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ====== REFERENCIAS AL DOM ======
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const geoButton = document.getElementById("geo-button");
const errorBox = document.getElementById("error");
const loadingBox = document.getElementById("loading");
const card = document.getElementById("weather-card");

const els = {
  city: document.getElementById("weather-city"),
  date: document.getElementById("weather-date"),
  icon: document.getElementById("weather-icon"),
  temp: document.getElementById("weather-temp"),
  description: document.getElementById("weather-description"),
  feels: document.getElementById("weather-feels"),
  minmax: document.getElementById("weather-minmax"),
  humidity: document.getElementById("weather-humidity"),
  wind: document.getElementById("weather-wind"),
};

// ====== HELPERS DE UI ======
function showError(message) {
  card.hidden = true;
  loadingBox.hidden = true;
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function showLoading() {
  errorBox.hidden = true;
  card.hidden = true;
  loadingBox.hidden = false;
}

function hideMessages() {
  errorBox.hidden = true;
  loadingBox.hidden = true;
}

/** Formatea un timestamp UNIX (segundos) a fecha local legible. */
function formatDate(unixSeconds) {
  return new Date(unixSeconds * 1000).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ====== CONSUMO DE LA API ======
/**
 * Consulta el tiempo actual de una ciudad.
 * @param {string} city - Nombre de la ciudad a buscar.
 * @returns {Promise<object>} Objeto con los datos ya normalizados.
 * @throws {Error} Con un mensaje amigable según el código de error HTTP.
 */
async function fetchWeatherByCity(city) {
  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&lang=es&appid=${API_KEY}`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    // Fallo de red: sin conexión, DNS, CORS, etc.
    throw new Error("No se pudo conectar con el servicio del tiempo. Revisa tu conexión a internet.");
  }

  if (!response.ok) {
    switch (response.status) {
      case 401:
        throw new Error("La API key no es válida. Comprueba el archivo .env y reinicia el servidor.");
      case 404:
        throw new Error(`No hemos encontrado la ciudad "${city}". Revisa que esté bien escrita.`);
      case 429:
        throw new Error("Has superado el límite de peticiones gratuitas. Inténtalo de nuevo en unos minutos.");
      default:
        throw new Error(`Error del servicio del tiempo (código ${response.status}). Inténtalo más tarde.`);
    }
  }

  const data = await response.json();
  return normalize(data);
}

/**
 * Consulta el tiempo actual usando coordenadas (geolocalización del navegador).
 * @param {number} lat
 * @param {number} lon
 */
async function fetchWeatherByCoords(lat, lon) {
  const url = `${BASE_URL}?lat=${lat}&lon=${lon}&units=metric&lang=es&appid=${API_KEY}`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("No se pudo conectar con el servicio del tiempo. Revisa tu conexión a internet.");
  }

  if (!response.ok) {
    throw new Error(
      response.status === 401
        ? "La API key no es válida. Comprueba el archivo .env y reinicia el servidor."
        : `Error del servicio del tiempo (código ${response.status}). Inténtalo más tarde.`,
    );
  }

  const data = await response.json();
  return normalize(data);
}

/** Extrae solo los campos que usamos, para que el resto del código sea más simple. */
function normalize(data) {
  return {
    city: data.name,
    country: data.sys?.country ?? "",
    date: data.dt,
    icon: data.weather?.[0]?.icon,
    description: data.weather?.[0]?.description ?? "—",
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    tempMin: Math.round(data.main.temp_min),
    tempMax: Math.round(data.main.temp_max),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s → km/h
  };
}

// ====== RENDERIZADO ======
function renderWeather(weather) {
  hideMessages();

  els.city.textContent = weather.country
    ? `${weather.city}, ${weather.country}`
    : weather.city;
  els.date.textContent = formatDate(weather.date);
  els.icon.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  els.icon.alt = weather.description;
  els.temp.textContent = weather.temp;
  els.description.textContent = weather.description;
  els.feels.textContent = `${weather.feelsLike} °C`;
  els.minmax.textContent = `${weather.tempMin} °C / ${weather.tempMax} °C`;
  els.humidity.textContent = `${weather.humidity} %`;
  els.wind.textContent = `${weather.windSpeed} km/h`;

  card.hidden = false;
}

// ====== EVENTOS ======
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = input.value.trim();

  // Validación: no enviar búsquedas vacías
  if (!city) {
    showError("Escribe el nombre de una ciudad para poder buscarla.");
    return;
  }

  showLoading();
  try {
    const weather = await fetchWeatherByCity(city);
    renderWeather(weather);
  } catch (error) {
    showError(error.message);
  }
});

// Búsqueda por geolocalización del navegador
geoButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showError("Tu navegador no soporta geolocalización. Busca la ciudad manualmente.");
    return;
  }

  showLoading();
  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      try {
        const weather = await fetchWeatherByCoords(coords.latitude, coords.longitude);
        renderWeather(weather);
      } catch (error) {
        showError(error.message);
      }
    },
    () => {
      showError("No hemos podido obtener tu ubicación. Comprueba los permisos del navegador o busca la ciudad manualmente.");
    },
  );
});

// ====== AVISO SI FALTA LA API KEY ======
if (!API_KEY) {
  showError(
    "Falta la API key. Copia .env.example como .env, pega tu clave de OpenWeatherMap y reinicia el servidor (npm run dev).",
  );
}
