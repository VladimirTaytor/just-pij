# PJ Podcast

_Fully customizable blog template with a Svelte.js front-end._

Deployed from [sanity.io/create](https://www.sanity.io/create?template=sanity-io/sanity-template-sapper-blog)

## What you have

- A Military-grade progressive blog with [Sapper](https://sapper.svelte.dev/)
- Structured content using [Sanity.io](https://www.sanity.io)
- Global deployment on [Netlify](https://netlify.com)

## Quick start

1. Clone this repository
2. `npm install` in the project root folder on local
3. `npm run dev` to start the studio and frontend locally
   - Your studio should be running on [http://localhost:3333](http://localhost:3333)
   - Your frontend should be running on [http://localhost:3000](http://localhost:3000)
4. `npm run build` to build to production locally

## Deploy changes

Netlify automatically deploys new changes commited to master on GitHub. If you want to change deployment branch, do so in [build & deploy settings on Netlify](https://www.netlify.com/docs/continuous-deployment/#branches-deploys).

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

## Stuck? Get help

[![Slack Community Button](https://slack.sanity.io/badge.svg)](https://slack.sanity.io/)

Join [Sanity’s developer community](https://slack.sanity.io) or ping us [on twitter](https://twitter.com/sanity_io).
