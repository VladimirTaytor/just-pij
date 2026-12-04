import { json } from '@sveltejs/kit'
import { episodeEntries, getEpisode } from '#lib/server/sanity.js'

export const prerender = true
export const trailingSlash = 'never'
export const entries = episodeEntries

export async function GET({ params }) {
  const post = await getEpisode(params.slug)
  return json({ post }, { status: post ? 200 : 404 })
}
