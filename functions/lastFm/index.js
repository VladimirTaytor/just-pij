const axios = require('axios')
const config = require('../../config')

const LAST_FM_BASE_URL = process.env.LAST_FM_BASE_URL || config.LAST_FM_BASE_URL
const LAST_FM_API_KEY = process.env.LAST_FM_API_KEY || config.LAST_FM_API_KEY
const LAST_FM_USERNAME = process.env.LAST_FM_USER || config.LAST_FM_USER

const fetchLatestTracks = async () => {
  const { data } = await axios.get(LAST_FM_BASE_URL, {
    params: {
      method: 'user.getrecenttracks',
      user: LAST_FM_USERNAME,
      api_key: LAST_FM_API_KEY,
      format: 'json',
      limit: 1
    },
    timeout: 5000
  })

  const tracks = data && data.recenttracks && data.recenttracks.track
  if (!Array.isArray(tracks)) {
    throw new Error('Last.fm response did not contain a track list')
  }

  return tracks
}

const findCurrentPlaying = async () => {
  const latestTracks = await fetchLatestTracks()
  const latestTrack = latestTracks[0]

  if (!latestTrack || !latestTrack.name || !latestTrack.artist || !latestTrack.artist['#text']) {
    return null
  }

  return {
    name: `${latestTrack.artist['#text']} - ${latestTrack.name}`,
    isPlaying: latestTrack['@attr'] && latestTrack['@attr'].nowplaying
  }
}

exports.handler = async function() {
  let nowPlaying = null
  let statusCode = 200

  try {
    nowPlaying = await findCurrentPlaying()
  } catch (error) {
    statusCode = 502
    console.error('Last.fm request failed', {
      status: error.response && error.response.status,
      code: error.code,
      message: error.message
    })
  }

  return {
    statusCode,
    body: JSON.stringify({ nowPlaying }),
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*"
    }
  };
}
