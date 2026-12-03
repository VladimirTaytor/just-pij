const fetchLastPlayed = async () => {
  if (!process.browser) return null

  try {
    const response = await fetch('/.netlify/functions/spotifyLastPlayed', {
      headers: {
        'Accept': 'application/json'
      }
    })
    if (!response.ok) return null

    const data = await response.json()
    const track = data && data.lastPlayed
    return track && typeof track.name === 'string' && track.name.trim() &&
      typeof track.url === 'string' && track.url.startsWith('https://open.spotify.com/track/')
      ? track
      : null
  } catch {
    return null
  }
}

export default fetchLastPlayed
