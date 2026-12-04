import { createClient } from '@sanity/client'
import { SANITY_TOKEN } from '$app/env/private'
import project from '../../../../studio/project.json'

const episodeFilter = `_type == "post" && defined(slug.current) &&
  dateTime(publishedAt) < dateTime(now()) && language match "uk" &&
  references(*[_type == "category" && title == "Podcast"]._id)`
const episodesQuery = `*[${episodeFilter}] | order(publishedAt desc)`

function getClient() {
  if (!SANITY_TOKEN) {
    throw new Error('Set SANITY_TOKEN to a Sanity Viewer token to load the production catalogue.')
  }

  return createClient({
    ...project,
    apiVersion: '2025-02-19',
    perspective: 'published',
    useCdn: false,
    token: SANITY_TOKEN,
  })
}

export function listEpisodes() {
  return getClient().fetch(episodesQuery)
}

export function episodeEntries() {
  return getClient().fetch(`*[${episodeFilter}]{ "slug": slug.current }`)
}

export function getEpisode(slug) {
  return getClient().fetch(`*[_type == "post" && slug.current == $slug][0]{
    ...,
    body[]{
      ...,
      children[]{
        ...,
        _type == "authorReference" => { author-> }
      },
      _type == "authorReference" => { author-> }
    }
  }`, { slug })
}

export function listBlogPosts() {
  return getClient().fetch(`*[_type == "post" && defined(slug.current) &&
    dateTime(publishedAt) < dateTime(now()) &&
    references(*[_type == "category" && title == "Blog"]._id)] | order(publishedAt desc)`)
}
