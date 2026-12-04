# Just Pij website

The SvelteKit frontend prerenders the public routes at build time. Server loaders and JSON endpoints use the Sanity project configuration in `studio/project.json` and read `SANITY_TOKEN` from the root environment. The Netlify publish directory is `web/__sapper__/export`.

Run these commands from the repository root.

- `npm run dev:web` serves the development site on port 3000.
- `npm run build-web` generates the static site.
- `npm start --workspace web` previews the build on port 3000.
- `npm test --workspace web` runs the Cypress smoke tests.

The English and Ukrainian interface dictionaries live in `messages/`. The selected language persists in the `locale` cookie. The public podcast catalogue contains the Ukrainian episodes in either interface language.
