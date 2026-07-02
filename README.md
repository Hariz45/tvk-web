# Tamilaga Vettri Kazhagam — People's Grievance Portal

A frontend-only React (Vite) application. No backend — all data (complaints,
appointments, volunteers, theme) is stored in the browser's LocalStorage.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- React 19 + Vite
- React Router DOM (client-side routing)
- Context API (`src/context/AppContext.jsx`) for theme, toasts, complaints,
  appointments and volunteers — all persisted to LocalStorage
- Framer Motion for page transitions, hero flag animation, card/timeline
  reveals and the success-modal confetti
- React Icons (Font Awesome set)
- Plain CSS with a shared design-token file (`src/index.css`) — no CSS
  framework

## Structure

```
src/
  components/   Navbar, Footer, Hero, Cards, Modal, Timeline, Stats,
                NewsTicker, Loader, Toast, Confetti, ScrollToTop
  pages/        Home, About, Principles, Vision, Grievance, Appointment,
                Track, Volunteer, Gallery, News, Contact
  context/      AppContext (global state + LocalStorage)
  hooks/        useCountUp (animated stat counters)
  data/         content.js (all static copy: ideologies, principles,
                districts, news, gallery, timeline)
  styles/       forms.css (shared form styling)
```

## Notes

- Image upload on the Grievance form is preview-only (base64 in memory/
  LocalStorage) — nothing is uploaded anywhere.
- Complaint IDs look like `TVK-XXXXX`, appointment tokens like `APT-XXXXX`.
- Dark mode toggle lives in the navbar and persists across sessions.
- This is a demo/portfolio-style build: content (address, phone, email,
  stats) is placeholder and should be replaced with real details before
  any real-world use.
