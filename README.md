# HorizonHop — Smart Travel Planner

A premium, production-quality travel planning web app. Search any city or
country and see current weather, a 5-day forecast, country facts, an
interactive map, a photo gallery, tourist attractions, and local time — all
in one place.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom design system — no default templates)
- React Router DOM
- Framer Motion
- React Leaflet + OpenStreetMap
- React Icons
- React Hot Toast
- Context API + localStorage (favorites, theme, search history)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Environment variables (all optional)

Copy `.env.example` to `.env` if you want higher-quality data. The app is
**fully functional with zero configuration** — every integration has a free,
key-free fallback:

| Feature | With a key | Without a key (default) |
|---|---|---|
| Weather | OpenWeather (`VITE_OPENWEATHER_API_KEY`) | Open-Meteo (free, no key) |
| Gallery | Unsplash (`VITE_UNSPLASH_ACCESS_KEY`) | Picsum placeholder photos |
| Country info | — | REST Countries (free, no key) |
| Attractions | — | Wikipedia GeoSearch, then a curated local dataset |
| Local time | — | WorldTimeAPI, then an offline Intl-based calculation |
| Map | — | OpenStreetMap tiles via Leaflet (always free) |

There is no single free, reliable global "tourist attractions" API, so
attractions come from Wikipedia's GeoSearch API first; if that returns
nothing useful, the app falls back to `src/data/fallbackAttractions.js`, a
curated dataset for popular searches (Paris, Dubai, Tokyo, Hunza, Skardu,
London) plus a generic fallback for anywhere else.

## Folder structure

```
src/
  components/
    layout/       Navbar, Footer
    home/         Hero, SearchBar, PopularDestinations, WhyChooseUs
    destination/  All Destination-page cards (weather, forecast, map, gallery...)
    common/       GlassCard, Skeleton, ErrorState, SectionTitle
  pages/          Home, Destination, Favorites, NotFound
  context/        ThemeContext, FavoritesContext
  hooks/          useDebounce, useLocalStorage, useOnlineStatus, useSearchHistory
  services/       One file per external API, each with its own fallback logic
  data/           Static data: popular destinations, fallback attractions
  styles/         Tailwind entry + custom component classes
```

## Design notes

- Palette: midnight indigo (dark mode), warm sand (light mode), sunset coral
  as the primary accent, ocean teal and compass gold as supporting accents —
  deliberately avoiding the generic purple/neon "AI product" look.
- Typography: Fraunces (display) paired with Plus Jakarta Sans (body/UI).
- Every data section on the Destination page is self-contained: it fetches
  its own data, and has its own loading skeleton and error/retry state, so a
  single failed API call never blanks out the rest of the page.
- Dark/light mode, favorites, and search history all persist to
  `localStorage` — no backend or account required.

## Known limitations

- WorldTimeAPI and OpenStreetMap's tile server are free public services and
  can occasionally rate-limit; the app degrades gracefully when they do.
- Wikipedia's GeoSearch works best for well-known landmarks; very small towns
  may land on the generic attractions fallback.
