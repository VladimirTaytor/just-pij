import { listEpisodes } from '#lib/server/sanity.js'

export async function load() {
  return { posts: await listEpisodes() }
}
