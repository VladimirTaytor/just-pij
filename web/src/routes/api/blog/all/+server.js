import { json } from '@sveltejs/kit'
import { listBlogPosts } from '#lib/server/sanity.js'

// The static blog is a placeholder. Keep this endpoint available in development.
export const prerender = false
export const trailingSlash = 'never'

export async function GET() {
  return json({ posts: await listBlogPosts() })
}
