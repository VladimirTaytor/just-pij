import { error } from '@sveltejs/kit'
import { episodeEntries, getEpisode } from '#lib/server/sanity.js'

export const entries = episodeEntries

export async function load({ params }) {
  const post = await getEpisode(params.slug)
  if (!post) error(404, 'Episode not found')
  return { post }
}
