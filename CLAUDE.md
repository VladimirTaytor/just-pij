# Just Pij

Just Pij is a podcast and blog with an English and Ukrainian interface. See [README.md](README.md) for setup, environment variables, and deployment.

## Workspaces

- `web/` is the SvelteKit frontend. Pages and JSON endpoints live in `web/src/routes/`. The server-only Sanity client and GROQ queries live in `web/src/lib/server/sanity.js`. The site prerenders the catalogue and episode pages and fetches the latest Spotify track in the browser from `/.netlify/functions/spotifyLastPlayed`.
- `studio/` is the Sanity Studio. The project ID and dataset live in `studio/project.json`, shared with the website. The Studio registers schemas, the desk tool and dashboard widgets in `studio/sanity.config.js`. The document definitions live in `studio/schemas/`.

## Commands

- `npm ci` installs both workspaces from the root lockfile.
- `npm run dev` starts the website on port 3000 and the Studio on port 3333.
- `npm run build` builds both workspaces locally and selects the relevant workspace on Netlify. The Netlify publish directories are `web/__sapper__/export` and `studio/dist`.
- `npm run lint` lints the Studio. `npm test` runs the website's Cypress tests and Studio schema validation.
- `npm run graphql-deploy` deploys the Sanity GraphQL API.

Netlify hosts the website and Studio separately. Content editors can trigger a Netlify rebuild from the dashboard to publish content changes on the static website.
