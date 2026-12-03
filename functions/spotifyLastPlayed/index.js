const axios = require('axios')

const fetchLastPlayed = async (clientId, clientSecret, refreshToken) => {
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken
  })
  const { data: token } = await axios.post(
    'https://accounts.spotify.com/api/token',
    body.toString(),
    {
      auth: { username: clientId, password: clientSecret },
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 4000
    }
  )

  if (!token || !token.access_token) {
    throw new Error('Spotify response did not contain an access token')
  }

  const { data } = await axios.get('https://api.spotify.com/v1/me/player/recently-played', {
    params: { limit: 1 },
    headers: { Authorization: `Bearer ${token.access_token}` },
    timeout: 4000
  })

  if (!data || !Array.isArray(data.items)) {
    throw new Error('Spotify response did not contain a listening history')
  }

  const track = data.items[0] && data.items[0].track
  const url = track && track.external_urls && track.external_urls.spotify
  if (!track || !track.name || !url || !url.startsWith('https://open.spotify.com/track/')) {
    return null
  }

  const artists = (track.artists || []).map(artist => artist.name).filter(Boolean)
  return {
    name: artists.length ? `${artists.join(', ')} - ${track.name}` : track.name,
    url
  }
}

exports.handler = async function() {
  const {
    SPOTIFY_CLIENT_ID: clientId,
    SPOTIFY_CLIENT_SECRET: clientSecret,
    SPOTIFY_REFRESH_TOKEN: refreshToken
  } = process.env

  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  }

  if (!clientId || !clientSecret || !refreshToken) {
    console.error('Spotify credentials are missing')
    return { statusCode: 503, headers, body: JSON.stringify({ lastPlayed: null }) }
  }

  try {
    const lastPlayed = await fetchLastPlayed(clientId, clientSecret, refreshToken)
    headers['Netlify-CDN-Cache-Control'] = 'public, max-age=60'
    return { statusCode: 200, headers, body: JSON.stringify({ lastPlayed }) }
  } catch (error) {
    console.error('Spotify listening history request failed', {
      status: error.response && error.response.status,
      code: error.code
    })
    return { statusCode: 502, headers, body: JSON.stringify({ lastPlayed: null }) }
  }
}
