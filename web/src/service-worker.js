import { version } from '$app/env'
import { assets, immutable } from '$app/manifest'

const assetCache = `just-pij-assets-${version}`
const offlineCache = `just-pij-offline-${version}`
const assetPaths = new Set(
  [...immutable, ...assets].map(({ path }) => new URL(path, self.location.origin).pathname),
)

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(assetCache)
    await cache.addAll([...assetPaths])
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys
      .filter((key) => /^(just-pij-(assets|offline)-|(?:cache|offline)\d+$)/.test(key))
      .filter((key) => key !== assetCache && key !== offlineCache)
      .map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin
  const sanityImage = url.origin === 'https://cdn.sanity.io' && request.destination === 'image'
  if (
    request.method !== 'GET' ||
    request.headers.has('range') ||
    request.cache === 'only-if-cached' ||
    (!sameOrigin && !sanityImage) ||
    (sameOrigin && url.pathname.startsWith('/.netlify/functions/'))
  ) return

  event.respondWith((async () => {
    if (sameOrigin && assetPaths.has(url.pathname)) {
      const cache = await caches.open(assetCache)
      return (await cache.match(url.pathname)) ?? fetch(request)
    }

    const cache = await caches.open(offlineCache)
    try {
      const response = await fetch(request)
      if (response.ok || (sanityImage && response.type === 'opaque')) {
        await cache.put(request, response.clone()).catch(() => {})
      }
      return response
    } catch (error) {
      const cached = await cache.match(request)
      if (cached) return cached
      throw error
    }
  })())
})
