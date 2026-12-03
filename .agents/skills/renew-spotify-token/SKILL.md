---
name: renew-spotify-token
description: Renew the Spotify refresh token used by the Last played widget on justpij.com. Use when asked to reauthorize Spotify listening history or rotate SPOTIFY_REFRESH_TOKEN in the site's Netlify production environment.
---

# Renew the Spotify token for justpij.com

Spotify refresh tokens expire six months after authorization. Refreshing an access token does not extend that deadline. Use the existing Spotify app and rotate only `SPOTIFY_REFRESH_TOKEN` during routine renewal. [Spotify token documentation](https://developer.spotify.com/documentation/web-api/tutorials/refreshing-tokens)

## Authorize the existing Spotify app

1. Confirm Netlify CLI access and identify the project `pj-podcast` by its custom domain `justpij.com`. Use the CLI or its API to confirm that the three `SPOTIFY_*` keys exist in production. Filter responses to key names and metadata before displaying them. On this workstation, the CLI's asdf shim may need `ASDF_NODEJS_VERSION` set to the installed Node version that provides `netlify`.
2. Use the existing `SPOTIFY_CLIENT_ID`. Get the matching client secret through the private secret input if it is unavailable locally. Netlify masks the saved production secret. Keep the client secret, authorization callback, and tokens out of chat, command output, and repository files.
3. Build a Spotify authorization URL at `https://accounts.spotify.com/authorize` with `client_id`, `response_type=code`, `scope=user-read-recently-played`, the registered redirect URI `http://127.0.0.1:8888/callback`, and a fresh random `state`. Have the owner authorize the app while signed in to the Spotify account whose history appears on the site. Collect the full callback URL privately. The loopback page can fail to load while the address bar still contains the callback. [Spotify authorization code flow](https://developer.spotify.com/documentation/web-api/tutorials/code-flow)
4. Verify the callback URI and state. Exchange the one-use code at `https://accounts.spotify.com/api/token` using HTTP Basic auth with the app's client ID and secret, and a form body with `grant_type=authorization_code`, `code`, and the same `redirect_uri`. Verify the new refresh token can obtain an access token and that `GET https://api.spotify.com/v1/me/player/recently-played?limit=1` succeeds. An empty track list is valid. If Spotify returns a replacement refresh token during that check, save the replacement.

## Update Netlify and verify

1. Keep the verified refresh token available privately until the write is confirmed. Update the site's existing `SPOTIFY_REFRESH_TOKEN` value in the `production` context, preserving its secret flag, scopes, and other context values. With the authenticated CLI, use `netlify api setEnvVarValue` and pass `account_id`, `site_id`, `key`, and a `body` containing `context: production` and the new `value`. Resolve the account ID from the verified site. The API can update the exact project even when the checkout is unlinked.
2. Verify with `netlify api getEnvVars` for the same account and site. Confirm only metadata for the token key, including the production context, masked secret flag, and Functions access. A successful CLI exit alone did not verify a write on this project. If the key is missing and must be recreated, the site's Starter plan rejects Functions-only scope. The verified combination for masked secrets is `builds`, `functions`, and `runtime`.
3. Netlify Functions pick up environment changes on a fresh deploy. For a live renewal, deploy the intended production revision through the existing pipeline and check `https://justpij.com/.netlify/functions/spotifyLastPlayed` for HTTP 200 and the expected `lastPlayed` response. If the Spotify function has never been deployed or the deployment is outside the request, report that the token is saved and live verification is pending.
