# ShoreSquad — Project scaffold

ShoreSquad is a community-focused web app that helps young people organize beach cleanups by combining maps, weather, and social features.

## Getting started

- Open the folder in VS Code.
- Start Live Server (using the Live Server extension) or run a local dev server.
  - Important: For the map tiles and Leaflet to load reliably, open the site via Live Server or a local HTTP server (not `file://`).
  - Quick commands (PowerShell):
```powershell
# If you have Node.js installed, run a quick static server
npx serve .
# Or, using Python 3 (if installed):
python -m http.server 5500
```
  - Then open `http://localhost:5500` (port may differ) in your browser.
- Files of interest:
  - `index.html` — page structure
  - `css/styles.css` — base styles and variables
  - `js/app.js` — starter JS with UI behavior and mock data
    - `js/app.js` — starter JS with UI behavior, Leaflet map and mock data

## What I created
- A minimal HTML5 single page with semantic markup and accessible features (ARIA labels and focus styles).
- CSS variables for a clear, brand-focused color palette (see below).
- A JavaScript app that renders mock events, basic geolocation, and UI interactions.
  - A JavaScript app that renders mock events, a Leaflet interactive map, basic geolocation, and UI interactions.
- A `.vscode/settings.json` file for Live Server configuration (port 5500).
- A `.gitignore` with `node_modules`, `.DS_Store`, and common build directories.

---

## Product Analysis & Recommendations

### Overview
- One-Line Pitch: Rally your crew, track weather, and hit the next beach cleanup with our dope map app!
- Target audience: Younger, environmentally-conscious people (teens to young adults) who use mobile devices and social apps routinely.
- Key value: Combine weather and maps with social features to make organizing and participating in beach cleanups easy and engaging.

### Suggested Color Palette
- Primary: Deep Sea Blue — #0277BD (use for main branding elements, navigation bars, and CTAs in some cases)
- Secondary: Seafoam / Turquoise — #00BFA5 (use to indicate successful actions, supportive UI elements)
- Accent: Coral — #FF6F61 (use as the primary accent & CTA color for energy and emotion)
- Neutral / Background: Sandy Neutral — #F3E9DC (card backgrounds, neutral sections)
- Dark Text: Charcoal — #0B2D3E (primary body text for accessibility)

Contrast & Accessibility notes:
- Use Charcoal (#0B2D3E) on lighter backgrounds to meet contrast for body text; test color pairings for WCAG AA/AAA.
- Reserve Coral (#FF6F61) for prominent CTAs and calls to action; ensure high contrast with text or add outline for readability.
- Offer a slightly darker primary for focus and hover states (e.g., #01669B) to preserve affordance.

### Typography & Iconography
- Use friendly sans-serifs like Inter or a system UI stack for clarity and modern look.
- Use rounded icons with energetic, playful strokes to fit the young/hip brand tone.

### JavaScript Features & Performance Patterns
Recommended features and APIs:
- Interactive Map: Use Mapbox GL JS or Leaflet for interactive maps and markers. Cache tiles and use vector tiles for speed.
- Geolocation: Use the Geolocation API for centering and quick directions.
- Weather API Integration: Fetch weather snapshots for locations (OpenWeatherMap, Weatherbit, or Meteomatics), and cache responses with localStorage or IndexedDB.
- Progressive Enhancement & PWA:
  - Use Service Workers to cache assets and API responses, enable offline mode for previously-seen areas and events.
  - Add Web App Manifest to allow Home screen installs on mobile.
- Background Jobs: Use Background Sync for sending queued RSVPs or event posts when coming back online.
- Push Notifications & Notifications API (opt-in): Alert volunteers about event changes, weather updates, or local meetups.
- Use Web Workers (or workerize) for heavy processing—e.g., computing lots of markers clustering, or geohash computations.
- Accessibility: Use ARIA labels and roles for map controls; provide accessible fallbacks for assistive tech.

Performance best practices:
- Bundle and tree-shake with a modern bundler (Vite, Rollup, Webpack) and avoid loading entire map SDKs if a lightweight library like Leaflet meets needs.
- Use HTTP/2 and CDN-hosted assets where appropriate.
- Lazy-load heavy resources (map library, worker, images) using dynamic imports or IntersectionObserver.
- Use preconnect and resource hints for API endpoints and map tiles.
- Use responsive images with srcset and WebP where supported; compress and serve via CDN.
- Debounce input for search fields and use requestAnimationFrame for frequent UI updates.

Minimum viable JS features for v1:
- Interactive map with user location and event markers.
- Basic RSVP & event create UX.
- Weather overlay for selected event.
- Basic social sharing (share links and native share where available).

### UX Design Principles (Usability & Accessibility)
Core rules:
1. Mobile-first & responsive: Design for mobile users first (most users will be on phones), then adapt to larger screens.
2. Clear hierarchy & CTA: Use the accent color for the primary CTA (Join/RSVP), visually separating it from navigation and supporting actions.
3. Large tap targets: Ensure interactive elements meet a 44x44px touch target where practical.
4. Keyboard & screen reader friendly: Use semantic HTML, focus management, logical tab order, ARIA attributes, and live regions for dynamic content such as weather updates.
5. Progressive disclosure: Show basic info by default; reveal detailed event info on demand (expand/collapse) to keep the map clear.
6. Onboarding: Provide a short, skippable onboarding to introduce key features (map, weather alerts, how to RSVP, location privacy).
7. Accessible color contrast: Ensure at least WCAG AA for text & UI elements; offer a high-contrast/large text toggle for users who need it.
8. Error handling & offline-first UX: Graceful fallbacks when APIs fail (map tiles, weather). Use cached data and clear feedback messages for network errors.
9. Privacy-first location usage: Be explicit about why location is needed and provide manual search as a fallback.
10. Social features that encourage positive behavior: leaderboards, badges, streaks, and team pages should be optional and transparent.

UX patterns to consider:
- Map-first layout with a search & filter bar floating above.
- Inline, expandable event cards with RSVP, directions, and weather snapshot.
- Social feed/updates with photos and impact metrics.

### Security & Privacy notes
- Never store location or email data without explicit consent and a clear privacy policy.
- Protect API keys—proxy server or environment variable store; don't bake them in the frontend.
- Rate limit sensitive endpoints and keep user communications opt-in.

## Next steps (development roadmap)
1. Build a minimal map integration (Leaflet + vector tiles), user auth (email), and an events CRUD API.
2. Integrate real-time weather for event coordinates.
3. Add offline & PWA features, and integrate social sharing.
4. Add analytics & monitoring for performance and errors.

---

If you’d like, I can:
- Wire up a basic map (Leaflet) and a real weather API (OpenWeatherMap) with example keys.
- Add a small build setup (package.json + Vite) or set up PWA + service worker scaffolding.

Let me know which you'd prefer and I’ll implement it! 🎯