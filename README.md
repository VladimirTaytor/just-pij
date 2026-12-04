# Just Pij

Just Pij is a bilingual podcast and blog built with SvelteKit and Sanity Studio. Netlify hosts the public website and the Studio as separate sites.

## Local development

1. Use the Node.js version in [`.nvmrc`](.nvmrc).
2. Run `npm ci` from the repository root. Both npm workspaces share the root lockfile.
3. Copy [`.env.example`](.env.example) to `.env` and set `SANITY_TOKEN` to a Viewer token for the production dataset. The website uses it on the server to render the podcast catalogue.
4. Run `npm run dev`. The [website](http://localhost:3000) and [Studio](http://localhost:3333) run together.

Use `npm run dev:web` or `npm run dev:studio` to start one workspace. Run `npm run lint` for the Studio lint check and `npm test` for the website's Cypress tests and Sanity schema validation. If Cypress needs its desktop binary, run `npm exec --workspace web -- cypress install`.

## Build and deploy

Run `npm run build` to build both workspaces. `npm run build-web` and `npm run build-studio` build them individually.

| Netlify site | Publish directory |
| --- | --- |
| Public website | `web/__sapper__/export` |
| Sanity Studio | `studio/dist` |

Both Netlify sites run the root build command. It selects the relevant workspace using Netlify’s site ID. Set `SANITY_TOKEN` with Builds scope on the website site. Netlify serves the prerendered pages and runs the Spotify endpoint from the root `functions/` directory. After publishing content in Sanity, trigger a website rebuild from the Studio dashboard.

## Spotify listening history

The homepage displays the latest song from the Spotify account that authorizes the app. Visitors can see the song without signing in. Spotify requires Premium for the owner of an app in Development Mode. [Spotify quota modes](https://developer.spotify.com/documentation/web-api/concepts/quota-modes)

1. Create a Web API app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and register `http://127.0.0.1:8888/callback` as its redirect URI.
2. Replace `YOUR_CLIENT_ID` in the URL below and open it while signed in to the Spotify account whose history you want to display. After approving access, copy the `code` parameter from the address bar. The loopback page can fail to load because there is no local callback server.

   ```text
   https://accounts.spotify.com/authorize?client_id=YOUR_CLIENT_ID&response_type=code&redirect_uri=http%3A%2F%2F127.0.0.1%3A8888%2Fcallback&scope=user-read-recently-played
   ```

3. Exchange the code from your terminal. Enter the Spotify client secret when curl prompts for the password. Copy `refresh_token` from the response.

   ```sh
   read -r spotify_client_id
   read -r spotify_authorization_code
   curl -sS --user "$spotify_client_id" https://accounts.spotify.com/api/token \
     --data-urlencode 'grant_type=authorization_code' \
     --data-urlencode "code=$spotify_authorization_code" \
     --data-urlencode 'redirect_uri=http://127.0.0.1:8888/callback'
   ```

4. Add `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN` to the Netlify production environment with Functions access. On Starter, masked secrets use the Builds, Functions, and Runtime scopes. Redeploy and check that `/.netlify/functions/spotifyLastPlayed` returns a track after you've played a song.

Spotify refresh tokens expire after six months. Use the [project renewal skill](.agents/skills/renew-spotify-token/SKILL.md) to reauthorize Spotify and update `SPOTIFY_REFRESH_TOKEN` in Netlify. [Spotify refresh token documentation](https://developer.spotify.com/documentation/web-api/tutorials/refreshing-tokens)
