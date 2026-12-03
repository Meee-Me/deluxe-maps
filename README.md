# Deluxe Maps

Part of the Deluxe websites: https://deluxe-maps.vercel.app. Find places, get directions, start turn-by-turn navigation.

- **Signs in with Deluxe Main** (top right). Saved places and recents are kept in the browser and, when signed in, in the account (`/api/data/maps/saved`, `/recents`).
- Look: the Deluxe suite stylesheet (`deluxe-suite.css` from Deluxe Main: gem band, shared fonts) plus purple/black and white themes.
- Layers: Map, Realistic (satellite with labels), Terrain, plus Transit and Biking overlays. Place chips: restaurants, hotels, things to do, museums, transit.
- Static site: `index.html`, `styles.css`, `app.js`. No build; Vercel serves the folder.

Free services used: MapTiler (tiles and search, key in `app.js` locked to the site's address), Photon and Overpass (OpenStreetMap), Esri imagery, routing.openstreetmap.de, OpenRailwayMap, Waymarked Trails. Fair use only: replace with paid providers if traffic grows.

Deluxe Main must list this address in `worker/apps.js` (`maps`) or sign-in is refused.

## Business search (Foursquare)

`api/places.js` is a Vercel function that searches Foursquare for shops, malls and other businesses. Set `FSQ_KEY` in the Vercel project's Environment Variables (Foursquare developer key) and redeploy; without it search falls back to the free OpenStreetMap sources. Test: `node tests/places.test.mjs`.
