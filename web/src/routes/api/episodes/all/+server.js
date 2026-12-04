import { json } from '@sveltejs/kit'
import { listEpisodes } from '#lib/server/sanity.js'

export const prerender = true
export const trailingSlash = 'never'

export async function GET() {
  return json({ posts: await listEpisodes() })
}
