# Turf Tactician

## Frontend development

From the repository root, run `npm install` (also refreshes the workspace lockfile), then `npm run dev`. BrowserSync serves the frontend and Sass watches the partials. Open the local URL printed in the terminal. Run `npm run build` for compressed CSS.

Edit `apps/frontend/scss/`, not generated `css/main.css`. Partials are grouped by architectural component and numbered to retain the original cascade order. The stadium wrapper also serves as the concourse BEM block; HTML element order is unchanged. Existing `style.css` is retained temporarily as the visual baseline, and is no longer loaded by HTML. Backend startup remains separate until a backend workspace exists.

Before merging: run npm install, commit the refreshed package-lock.json, run npm run build and compare the stadium against the original at multiple viewport sizes. The migration retains all original declaration values; no browser-level visual verification has been performed.
