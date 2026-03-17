# 🌤️ Weather Dashboard

A real-time weather dashboard with glassmorphism UI, dynamic weather themes, and a built-in demo mode. Search any city to see current conditions, hourly forecasts, and 5-day outlooks — all in a beautiful, responsive interface.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Features

- **Current Weather** — Temperature, humidity, wind speed, pressure, visibility, feels-like, sunrise/sunset
- **Hourly Forecast** — Scrollable 24-hour forecast with weather icons
- **5-Day Forecast** — Daily high/low temperatures and conditions
- **City Search** — Autocomplete-style search with suggestions
- **Geolocation** — Detect your location automatically
- **Dynamic Themes** — Background gradients change based on weather (sunny, rainy, cloudy, night, etc.)
- **Dark Mode** — Toggle between light and dark themes
- **Temperature Units** — Switch between °F and °C
- **Search History** — Quick access to recently viewed cities
- **Demo Mode** — Works out of the box with sample data for 5 cities
- **Responsive Design** — Looks great on mobile and desktop
- **Glassmorphism UI** — Modern frosted-glass card design

## Demo Mode

The app ships with a **built-in demo mode** that provides sample weather data for five cities:

- 🗽 New York
- 🏛️ London
- 🗼 Tokyo
- 🤠 Houston
- ⛳ Dallas

Demo mode activates automatically when no API key is configured. A banner at the top lets you know you're in demo mode and provides a quick link to add your API key.

## Getting an API Key

To use live weather data:

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Create a free account
3. Navigate to **API Keys** in your account dashboard
4. Copy your API key
5. Open the app, click the **Settings** (gear icon), and paste your key

The free tier includes:
- 1,000 API calls/day
- Current weather data
- 5-day / 3-hour forecast
- Geocoding

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/weather-dashboard.git
   cd weather-dashboard
   ```

2. Open `index.html` in your browser:
   ```bash
   # macOS
   open index.html

   # Linux
   xdg-open index.html

   # Windows
   start index.html
   ```

   Or use a local dev server:
   ```bash
   # Python
   python3 -m http.server 8000

   # Node.js (npx)
   npx serve .
   ```

3. (Optional) Add your OpenWeatherMap API key via the Settings modal for live data.

## Project Structure

```
weather-dashboard/
├── index.html      # Main HTML structure
├── style.css       # Glassmorphism styles & responsive layout
├── app.js          # Application logic, API calls, rendering
├── README.md       # This file
└── .gitignore      # Git ignore rules
```

## Technologies

- **HTML5** — Semantic markup with accessibility attributes
- **CSS3** — Custom properties, Flexbox, Grid, glassmorphism, animations
- **JavaScript (ES6+)** — Modules, async/await, DOM manipulation
- **OpenWeatherMap API** — Weather data, geocoding, forecasts
- **Google Fonts** — Plus Jakarta Sans, Sora
- **localStorage** — Persists API key, theme, unit preference, and search history

## API Reference

| Endpoint | Description |
|----------|-------------|
| `/data/2.5/weather` | Current weather by city name |
| `/data/2.5/forecast` | 5-day / 3-hour forecast by coordinates |
| `/geo/1.0/direct` | Geocoding (city name → coordinates) |
| `/geo/1.0/reverse` | Reverse geocoding (coordinates → city name) |

Full documentation: [OpenWeatherMap API Docs](https://openweathermap.org/api)

## License

MIT License. See [LICENSE](LICENSE) for details.
