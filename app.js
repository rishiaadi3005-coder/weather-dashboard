/* ============================================================
   Weather Dashboard — Application Logic
   Handles API calls, demo data, UI rendering, and state
   ============================================================ */

// ----- Constants ----- //

const OWM_BASE = 'https://api.openweathermap.org/data/2.5';
const OWM_GEO  = 'https://api.openweathermap.org/geo/1.0';

// Weather condition → emoji mapping
const WEATHER_ICONS = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '🌨️', '13n': '🌨️',
  '50d': '🌫️', '50n': '🌫️',
};

// Weather condition → background gradient mapping
const WEATHER_THEMES = {
  clear:        { start: '#f6d365', end: '#fda085' },
  clouds:       { start: '#667eea', end: '#764ba2' },
  rain:         { start: '#4facfe', end: '#00f2fe' },
  drizzle:      { start: '#89f7fe', end: '#66a6ff' },
  thunderstorm: { start: '#0f0c29', end: '#302b63' },
  snow:         { start: '#e6e9f0', end: '#eef1f5' },
  mist:         { start: '#a8c0ff', end: '#3f2b96' },
  fog:          { start: '#a8c0ff', end: '#3f2b96' },
  haze:         { start: '#c9d6ff', end: '#e2e2e2' },
  default:      { start: '#667eea', end: '#764ba2' },
};
// Map for night versions
const WEATHER_THEMES_NIGHT = {
  clear:        { start: '#0f2027', end: '#203a43' },
  clouds:       { start: '#1a1a2e', end: '#16213e' },
  rain:         { start: '#0f2027', end: '#2c5364' },
  drizzle:      { start: '#0f2027', end: '#2c5364' },
  thunderstorm: { start: '#0f0c29', end: '#1a1a2e' },
  snow:         { start: '#1a1a2e', end: '#2d3436' },
  default:      { start: '#0f2027', end: '#2c5364' },
};


// ----- Demo / Sample Data ----- //

function buildDemoData() {
  const now = Math.floor(Date.now() / 1000);
  const cities = {
    'New York': {
      current: {
        name: 'New York', sys: { country: 'US', sunrise: now - 3600 * 4, sunset: now + 3600 * 4 },
        coord: { lat: 40.71, lon: -74.01 },
        main: { temp: 62, feels_like: 59, humidity: 54, pressure: 1015 },
        wind: { speed: 8.5 }, visibility: 10000,
        weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }],
        dt: now,
      },
    },
    'London': {
      current: {
        name: 'London', sys: { country: 'GB', sunrise: now - 3600 * 5, sunset: now + 3600 * 3 },
        coord: { lat: 51.51, lon: -0.13 },
        main: { temp: 52, feels_like: 49, humidity: 72, pressure: 1008 },
        wind: { speed: 12.3 }, visibility: 8000,
        weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }],
        dt: now,
      },
    },
    'Tokyo': {
      current: {
        name: 'Tokyo', sys: { country: 'JP', sunrise: now - 3600 * 8, sunset: now - 3600 * 1 },
        coord: { lat: 35.68, lon: 139.69 },
        main: { temp: 68, feels_like: 66, humidity: 60, pressure: 1020 },
        wind: { speed: 5.7 }, visibility: 10000,
        weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01n' }],
        dt: now,
      },
    },
    'Houston': {
      current: {
        name: 'Houston', sys: { country: 'US', sunrise: now - 3600 * 3, sunset: now + 3600 * 5 },
        coord: { lat: 29.76, lon: -95.37 },
        main: { temp: 85, feels_like: 90, humidity: 68, pressure: 1012 },
        wind: { speed: 6.2 }, visibility: 10000,
        weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }],
        dt: now,
      },
    },
    'Dallas': {
      current: {
        name: 'Dallas', sys: { country: 'US', sunrise: now - 3600 * 3, sunset: now + 3600 * 5 },
        coord: { lat: 32.78, lon: -96.80 },
        main: { temp: 88, feels_like: 92, humidity: 45, pressure: 1010 },
        wind: { speed: 10.1 }, visibility: 10000,
        weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
        dt: now,
      },
    },
  };

  // Generate hourly and forecast data for each city
  Object.values(cities).forEach(city => {
    const base = city.current.main.temp;
    const iconCode = city.current.weather[0].icon;

    // Hourly: 24 entries, 3-hour spacing (matching OWM free tier)
    city.hourly = { list: [] };
    for (let i = 0; i < 8; i++) {
      const hourOffset = i * 3;
      const variation = Math.round((Math.random() - 0.5) * 10);
      const isNight = (i * 3) > 12;
      const icon = isNight ? iconCode.replace('d', 'n') : iconCode;
      city.hourly.list.push({
        dt: now + hourOffset * 3600,
        main: { temp: base + variation, feels_like: base + variation - 2 },
        weather: [{ ...city.current.weather[0], icon }],
        pop: Math.random() * 0.5,
      });
    }

    // 5-day forecast
    city.forecast = { list: [] };
    const conditions = [
      { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' },
      { id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' },
      { id: 500, main: 'Rain', description: 'light rain', icon: '10d' },
      { id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' },
      { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' },
    ];
    for (let d = 1; d <= 5; d++) {
      const dayTime = now + d * 86400;
      const high = base + Math.round((Math.random() - 0.3) * 12);
      const low = high - Math.round(5 + Math.random() * 10);
      // OWM free tier gives 3-hour intervals; we simulate noon entries
      city.forecast.list.push({
        dt: dayTime,
        main: { temp: high, temp_min: low, temp_max: high },
        weather: [conditions[d - 1]],
      });
    }
  });

  return cities;
}


// ----- Application State ----- //

const state = {
  apiKey: localStorage.getItem('owm_api_key') || '',
  unit: localStorage.getItem('owm_unit') || 'imperial',
  theme: localStorage.getItem('owm_theme') || 'light',
  demoMode: true,
  demoData: buildDemoData(),
  searchHistory: JSON.parse(localStorage.getItem('owm_history') || '[]'),
  currentCity: null,
  currentData: null,
  debounceTimer: null,
  suggestionIndex: -1,
};

// Determine mode on init
if (state.apiKey) {
  state.demoMode = false;
}


// ----- DOM References ----- //

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  body: document.body,
  html: document.documentElement,

  demoBanner:     $('#demo-banner'),
  demoBannerBtn:  $('#demo-banner-btn'),
  demoBannerClose:$('#demo-banner-close'),

  settingsModal:  $('#settings-modal'),
  settingsBtn:    $('#settings-btn'),
  modalClose:     $('#modal-close'),
  apiKeyInput:    $('#api-key-input'),
  saveApiKey:     $('#save-api-key'),
  apiKeyStatus:   $('#api-key-status'),
  unitBtns:       $$('.unit-btn'),

  themeToggle:    $('#theme-toggle'),
  locateBtn:      $('#locate-btn'),

  citySearch:     $('#city-search'),
  suggestions:    $('#search-suggestions'),

  loading:        $('#loading-state'),
  error:          $('#error-state'),
  errorMessage:   $('#error-message'),
  errorRetry:     $('#error-retry'),
  welcome:        $('#welcome-state'),
  content:        $('#weather-content'),

  cityName:       $('#city-name'),
  weatherDate:    $('#weather-date'),
  weatherIcon:    $('#weather-icon'),
  currentTemp:    $('#current-temp'),
  weatherDesc:    $('#weather-desc'),
  feelsLike:      $('#feels-like'),
  humidity:       $('#humidity'),
  wind:           $('#wind'),
  pressure:       $('#pressure'),
  visibility:     $('#visibility'),
  sunrise:        $('#sunrise'),
  sunset:         $('#sunset'),

  hourlyContainer:   $('#hourly-container'),
  forecastContainer: $('#forecast-container'),

  historySection:    $('#history-section'),
  historyContainer:  $('#history-container'),

  quickCityBtns:     $$('.quick-city-btn'),
};


// ----- Helpers ----- //

/** Format temperature value with unit symbol */
function formatTemp(temp, showUnit = true) {
  const rounded = Math.round(temp);
  if (!showUnit) return `${rounded}`;
  return state.unit === 'metric' ? `${rounded}°C` : `${rounded}°F`;
}

/** Convert F to C if metric is selected (demo data is in F) */
function convertTemp(f) {
  return state.unit === 'metric' ? Math.round((f - 32) * 5 / 9) : f;
}

/** Format wind speed */
function formatWind(speed) {
  return state.unit === 'metric' ? `${Math.round(speed * 1.609)} km/h` : `${Math.round(speed)} mph`;
}

/** Format visibility */
function formatVisibility(meters) {
  if (state.unit === 'metric') return `${(meters / 1000).toFixed(1)} km`;
  return `${(meters / 1609.34).toFixed(1)} mi`;
}

/** Format unix timestamp to time string */
function formatTime(unix, offsetSec = 0) {
  const d = new Date((unix + offsetSec) * 1000);
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/** Get day name from unix timestamp */
function getDayName(unix) {
  return new Date(unix * 1000).toLocaleDateString([], { weekday: 'short' });
}

/** Format date for display */
function formatDate(unix) {
  return new Date(unix * 1000).toLocaleDateString([], {
    weekday: 'long', month: 'long', day: 'numeric',
  });
}

/** Get weather emoji from icon code */
function getWeatherIcon(iconCode) {
  return WEATHER_ICONS[iconCode] || '🌡️';
}

/** Set dynamic background gradient based on weather condition */
function setWeatherTheme(conditionMain, iconCode) {
  const key = conditionMain.toLowerCase();
  const isNight = iconCode.endsWith('n');
  const themeMap = isNight ? WEATHER_THEMES_NIGHT : WEATHER_THEMES;
  const theme = themeMap[key] || themeMap.default || WEATHER_THEMES.default;
  dom.html.style.setProperty('--gradient-start', theme.start);
  dom.html.style.setProperty('--gradient-end', theme.end);
}

/** Show a single view state */
function showView(viewName) {
  dom.loading.classList.add('hidden');
  dom.error.classList.add('hidden');
  dom.welcome.classList.add('hidden');
  dom.content.classList.add('hidden');

  switch (viewName) {
    case 'loading': dom.loading.classList.remove('hidden'); break;
    case 'error':   dom.error.classList.remove('hidden'); break;
    case 'welcome': dom.welcome.classList.remove('hidden'); break;
    case 'content': dom.content.classList.remove('hidden'); break;
  }
}


// ----- API Calls ----- //

/** Fetch current weather from OWM */
async function fetchCurrentWeather(city) {
  const url = `${OWM_BASE}/weather?q=${encodeURIComponent(city)}&units=${state.unit}&appid=${state.apiKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status === 404 ? `City "${city}" not found` : `API error (${res.status})`);
  return res.json();
}

/** Fetch 5-day / 3-hour forecast from OWM */
async function fetchForecast(lat, lon) {
  const url = `${OWM_BASE}/forecast?lat=${lat}&lon=${lon}&units=${state.unit}&appid=${state.apiKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Forecast API error (${res.status})`);
  return res.json();
}

/** Geocoding search for city suggestions */
async function fetchGeoSuggestions(query) {
  if (!state.apiKey) return [];
  const url = `${OWM_GEO}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${state.apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  return res.json();
}

/** Reverse geocoding */
async function fetchReverseGeo(lat, lon) {
  if (!state.apiKey) return null;
  const url = `${OWM_GEO}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${state.apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  return data[0]?.name || null;
}


// ----- Data Loading ----- //

/** Main function to load weather for a city */
async function loadWeather(cityName) {
  showView('loading');

  try {
    let currentData, hourlyData, forecastData;

    if (state.demoMode) {
      // Use demo data
      const key = Object.keys(state.demoData).find(
        k => k.toLowerCase() === cityName.toLowerCase()
      );
      if (!key) {
        throw new Error(`City "${cityName}" not found in demo data. Try: New York, London, Tokyo, Houston, or Dallas.`);
      }
      const demo = state.demoData[key];
      currentData = demo.current;
      hourlyData = demo.hourly;
      forecastData = demo.forecast;
    } else {
      // Live API calls
      currentData = await fetchCurrentWeather(cityName);
      const { lat, lon } = currentData.coord;
      const forecastRaw = await fetchForecast(lat, lon);

      // Split forecast into hourly (first 8 entries = 24h) and daily
      hourlyData = { list: forecastRaw.list.slice(0, 8) };

      // Group forecast by day and pick representative entry per day
      const dailyMap = {};
      forecastRaw.list.forEach(entry => {
        const day = new Date(entry.dt * 1000).toDateString();
        if (!dailyMap[day]) dailyMap[day] = [];
        dailyMap[day].push(entry);
      });

      const today = new Date().toDateString();
      forecastData = { list: [] };
      Object.entries(dailyMap).forEach(([day, entries]) => {
        if (day === today) return; // skip today
        // Find min/max temps and use midday entry for icon
        const temps = entries.map(e => e.main.temp);
        const midday = entries.find(e => new Date(e.dt * 1000).getHours() >= 12) || entries[0];
        forecastData.list.push({
          dt: midday.dt,
          main: {
            temp: midday.main.temp,
            temp_min: Math.min(...entries.map(e => e.main.temp_min)),
            temp_max: Math.max(...entries.map(e => e.main.temp_max)),
          },
          weather: midday.weather,
        });
      });
      forecastData.list = forecastData.list.slice(0, 5);
    }

    state.currentCity = cityName;
    state.currentData = { current: currentData, hourly: hourlyData, forecast: forecastData };

    renderCurrentWeather(currentData);
    renderHourlyForecast(hourlyData, currentData);
    renderDailyForecast(forecastData);
    setWeatherTheme(currentData.weather[0].main, currentData.weather[0].icon);
    addToHistory(currentData.name);
    renderHistory();

    showView('content');
  } catch (err) {
    dom.errorMessage.textContent = err.message;
    showView('error');
  }
}


// ----- Rendering ----- //

function renderCurrentWeather(data) {
  const temp = state.demoMode ? convertTemp(data.main.temp) : Math.round(data.main.temp);
  const feelsLike = state.demoMode ? convertTemp(data.main.feels_like) : Math.round(data.main.feels_like);
  const windSpeed = state.demoMode && state.unit === 'metric'
    ? Math.round(data.wind.speed * 1.609)
    : Math.round(data.wind.speed);
  const windUnit = state.unit === 'metric' ? 'km/h' : 'mph';

  dom.cityName.textContent = `${data.name}, ${data.sys.country}`;
  dom.weatherDate.textContent = formatDate(data.dt);
  dom.weatherIcon.textContent = getWeatherIcon(data.weather[0].icon);
  dom.currentTemp.textContent = formatTemp(temp);
  dom.weatherDesc.textContent = data.weather[0].description;
  dom.feelsLike.textContent = `Feels like ${formatTemp(feelsLike)}`;
  dom.humidity.textContent = `${data.main.humidity}%`;
  dom.wind.textContent = `${windSpeed} ${windUnit}`;
  dom.pressure.textContent = `${data.main.pressure} hPa`;
  dom.visibility.textContent = formatVisibility(data.visibility);
  dom.sunrise.textContent = formatTime(data.sys.sunrise);
  dom.sunset.textContent = formatTime(data.sys.sunset);
}

function renderHourlyForecast(data, currentData) {
  dom.hourlyContainer.innerHTML = '';

  data.list.forEach((entry, i) => {
    const temp = state.demoMode ? convertTemp(entry.main.temp) : Math.round(entry.main.temp);
    const card = document.createElement('div');
    card.className = `hourly-card${i === 0 ? ' now' : ''}`;
    card.innerHTML = `
      <span class="hourly-time">${i === 0 ? 'Now' : formatTime(entry.dt)}</span>
      <span class="hourly-icon">${getWeatherIcon(entry.weather[0].icon)}</span>
      <span class="hourly-temp">${formatTemp(temp)}</span>
    `;
    dom.hourlyContainer.appendChild(card);
  });
}

function renderDailyForecast(data) {
  dom.forecastContainer.innerHTML = '';

  data.list.forEach((entry, i) => {
    const high = state.demoMode ? convertTemp(entry.main.temp_max) : Math.round(entry.main.temp_max);
    const low = state.demoMode ? convertTemp(entry.main.temp_min) : Math.round(entry.main.temp_min);
    const card = document.createElement('div');
    card.className = 'forecast-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <span class="forecast-day">${getDayName(entry.dt)}</span>
      <span class="forecast-icon">${getWeatherIcon(entry.weather[0].icon)}</span>
      <div class="forecast-temps">
        <span class="forecast-high">${formatTemp(high, false)}°</span>
        <span class="forecast-low">${formatTemp(low, false)}°</span>
      </div>
      <span class="forecast-desc">${entry.weather[0].description}</span>
    `;
    dom.forecastContainer.appendChild(card);
  });
}


// ----- Search History ----- //

function addToHistory(cityName) {
  // Remove duplicate if exists, then prepend
  state.searchHistory = state.searchHistory.filter(
    c => c.toLowerCase() !== cityName.toLowerCase()
  );
  state.searchHistory.unshift(cityName);
  state.searchHistory = state.searchHistory.slice(0, 8);
  localStorage.setItem('owm_history', JSON.stringify(state.searchHistory));
}

function removeFromHistory(cityName) {
  state.searchHistory = state.searchHistory.filter(
    c => c.toLowerCase() !== cityName.toLowerCase()
  );
  localStorage.setItem('owm_history', JSON.stringify(state.searchHistory));
  renderHistory();
}

function renderHistory() {
  if (state.searchHistory.length === 0) {
    dom.historySection.classList.add('hidden');
    return;
  }
  dom.historySection.classList.remove('hidden');
  dom.historyContainer.innerHTML = '';

  state.searchHistory.forEach(city => {
    const chip = document.createElement('div');
    chip.className = 'history-chip';
    chip.innerHTML = `
      <span class="history-chip-name">${city}</span>
      <span class="history-chip-remove" data-city="${city}" title="Remove">×</span>
    `;
    chip.querySelector('.history-chip-name').addEventListener('click', () => {
      dom.citySearch.value = city;
      loadWeather(city);
    });
    chip.querySelector('.history-chip-remove').addEventListener('click', (e) => {
      e.stopPropagation();
      removeFromHistory(city);
    });
    dom.historyContainer.appendChild(chip);
  });
}


// ----- Search Suggestions ----- //

function showSuggestions(items) {
  if (!items.length) {
    dom.suggestions.classList.add('hidden');
    return;
  }
  dom.suggestions.innerHTML = '';
  state.suggestionIndex = -1;

  items.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'suggestion-item';
    div.dataset.index = i;

    if (item.country) {
      // Geocoding result
      div.innerHTML = `
        <span>${item.name}${item.state ? ', ' + item.state : ''}</span>
        <span class="country-code">${item.country}</span>
      `;
      div.addEventListener('click', () => {
        dom.citySearch.value = item.name;
        dom.suggestions.classList.add('hidden');
        loadWeather(item.name);
      });
    } else {
      // Demo city
      div.innerHTML = `<span>${item.name}</span><span class="country-code">Demo</span>`;
      div.addEventListener('click', () => {
        dom.citySearch.value = item.name;
        dom.suggestions.classList.add('hidden');
        loadWeather(item.name);
      });
    }

    dom.suggestions.appendChild(div);
  });

  dom.suggestions.classList.remove('hidden');
}

function handleSearchInput(query) {
  clearTimeout(state.debounceTimer);

  if (!query.trim()) {
    dom.suggestions.classList.add('hidden');
    return;
  }

  state.debounceTimer = setTimeout(async () => {
    if (state.demoMode) {
      // Filter demo cities
      const matches = Object.keys(state.demoData)
        .filter(c => c.toLowerCase().includes(query.toLowerCase()))
        .map(name => ({ name }));
      showSuggestions(matches);
    } else {
      const results = await fetchGeoSuggestions(query);
      showSuggestions(results);
    }
  }, 300);
}

// Keyboard navigation for suggestions
function handleSearchKeydown(e) {
  const items = dom.suggestions.querySelectorAll('.suggestion-item');
  if (!items.length || dom.suggestions.classList.contains('hidden')) {
    if (e.key === 'Enter' && dom.citySearch.value.trim()) {
      loadWeather(dom.citySearch.value.trim());
    }
    return;
  }

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    state.suggestionIndex = Math.min(state.suggestionIndex + 1, items.length - 1);
    items.forEach((el, i) => el.classList.toggle('active', i === state.suggestionIndex));
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    state.suggestionIndex = Math.max(state.suggestionIndex - 1, 0);
    items.forEach((el, i) => el.classList.toggle('active', i === state.suggestionIndex));
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (state.suggestionIndex >= 0) {
      items[state.suggestionIndex].click();
    } else {
      dom.suggestions.classList.add('hidden');
      loadWeather(dom.citySearch.value.trim());
    }
  } else if (e.key === 'Escape') {
    dom.suggestions.classList.add('hidden');
  }
}


// ----- Theme Toggle ----- //

function setTheme(theme) {
  state.theme = theme;
  dom.html.setAttribute('data-theme', theme);
  localStorage.setItem('owm_theme', theme);
}


// ----- Unit Toggle ----- //

function setUnit(unit) {
  state.unit = unit;
  localStorage.setItem('owm_unit', unit);
  dom.unitBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.unit === unit);
  });

  // Re-render if we have data
  if (state.currentCity) {
    loadWeather(state.currentCity);
  }
}


// ----- Settings Modal ----- //

function openSettings() {
  dom.settingsModal.classList.remove('hidden');
  dom.apiKeyInput.value = state.apiKey;
  dom.apiKeyStatus.textContent = '';
}

function closeSettings() {
  dom.settingsModal.classList.add('hidden');
}

function saveApiKey() {
  const key = dom.apiKeyInput.value.trim();
  if (!key) {
    state.apiKey = '';
    state.demoMode = true;
    localStorage.removeItem('owm_api_key');
    dom.apiKeyStatus.textContent = 'API key removed. Using demo mode.';
    dom.apiKeyStatus.className = 'setting-status success';
    dom.demoBanner.classList.remove('hidden');
    return;
  }

  state.apiKey = key;
  state.demoMode = false;
  localStorage.setItem('owm_api_key', key);
  dom.apiKeyStatus.textContent = 'API key saved! Live data enabled.';
  dom.apiKeyStatus.className = 'setting-status success';
  dom.demoBanner.classList.add('hidden');

  // Reload current city with live data
  if (state.currentCity) {
    loadWeather(state.currentCity);
  }
}


// ----- Geolocation ----- //

async function detectLocation() {
  if (!navigator.geolocation) {
    dom.errorMessage.textContent = 'Geolocation is not supported by your browser.';
    showView('error');
    return;
  }

  showView('loading');

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;

      if (state.demoMode) {
        // In demo mode just load New York as fallback
        loadWeather('New York');
        return;
      }

      try {
        const cityName = await fetchReverseGeo(latitude, longitude);
        if (cityName) {
          dom.citySearch.value = cityName;
          loadWeather(cityName);
        } else {
          throw new Error('Could not determine city name from coordinates.');
        }
      } catch (err) {
        dom.errorMessage.textContent = err.message;
        showView('error');
      }
    },
    (err) => {
      let msg = 'Could not detect your location.';
      if (err.code === 1) msg = 'Location access denied. Please enable location permissions.';
      if (err.code === 2) msg = 'Location unavailable. Please try again.';
      dom.errorMessage.textContent = msg;
      showView('error');
    },
    { timeout: 10000 }
  );
}


// ----- Event Listeners ----- //

function initEventListeners() {
  // Search
  dom.citySearch.addEventListener('input', (e) => handleSearchInput(e.target.value));
  dom.citySearch.addEventListener('keydown', handleSearchKeydown);
  dom.citySearch.addEventListener('focus', () => {
    if (dom.citySearch.value.trim()) handleSearchInput(dom.citySearch.value);
  });

  // Close suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
      dom.suggestions.classList.add('hidden');
    }
  });

  // Quick city buttons
  dom.quickCityBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.city;
      dom.citySearch.value = city;
      loadWeather(city);
    });
  });

  // Theme toggle
  dom.themeToggle.addEventListener('click', () => {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  // Location
  dom.locateBtn.addEventListener('click', detectLocation);

  // Settings
  dom.settingsBtn.addEventListener('click', openSettings);
  dom.modalClose.addEventListener('click', closeSettings);
  dom.settingsModal.addEventListener('click', (e) => {
    if (e.target === dom.settingsModal) closeSettings();
  });
  dom.saveApiKey.addEventListener('click', saveApiKey);
  dom.apiKeyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveApiKey();
  });

  // Unit toggles
  dom.unitBtns.forEach(btn => {
    btn.addEventListener('click', () => setUnit(btn.dataset.unit));
  });

  // Demo banner
  dom.demoBannerBtn.addEventListener('click', openSettings);
  dom.demoBannerClose.addEventListener('click', () => {
    dom.demoBanner.classList.add('hidden');
  });

  // Error retry
  dom.errorRetry.addEventListener('click', () => {
    if (state.currentCity) {
      loadWeather(state.currentCity);
    } else {
      showView('welcome');
    }
  });

  // Keyboard shortcut: Escape closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSettings();
      dom.suggestions.classList.add('hidden');
    }
  });
}


// ----- Initialization ----- //

function init() {
  // Apply saved theme
  setTheme(state.theme);

  // Apply saved unit
  dom.unitBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.unit === state.unit);
  });

  // Show demo banner if no API key
  if (state.demoMode) {
    dom.demoBanner.classList.remove('hidden');
  }

  // Show welcome or load last city
  if (state.searchHistory.length > 0) {
    loadWeather(state.searchHistory[0]);
  } else {
    showView('welcome');
  }

  renderHistory();
  initEventListeners();
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
