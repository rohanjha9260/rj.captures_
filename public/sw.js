const CACHE_NAME = 'rj-captures-dev'
const NETWORK_TIMEOUT_MS = 4000
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/images/logo.webp?v=4',
  '/favicon.png?v=4',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(
          SHELL_ASSETS.map((asset) => new Request(asset, { cache: 'reload' }))
        )
      )
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  )
})

function networkFirstWithTimeout(event, request, fallbackUrl) {
  const getCached = () =>
    caches
      .match(request, { cacheName: CACHE_NAME })
      .then(
        (cached) =>
          cached ||
          (fallbackUrl
            ? caches.match(fallbackUrl, { cacheName: CACHE_NAME })
            : undefined)
      )

  const networkPromise = fetch(request).then((response) => {
    if (response && response.status === 200) {
      const copy = response.clone()
      event.waitUntil(
        caches
          .open(CACHE_NAME)
          .then((cache) => cache.put(request, copy))
          .catch(() => {})
      )
    }
    return response
  })

  return new Promise((resolve, reject) => {
    let settled = false
    const timer = setTimeout(() => {
      getCached().then((cached) => {
        if (!settled && cached) {
          settled = true
          resolve(cached)
        }
      })
    }, NETWORK_TIMEOUT_MS)

    networkPromise
      .then((response) => {
        clearTimeout(timer)
        if (!settled) {
          settled = true
          resolve(response)
        }
      })
      .catch((err) => {
        clearTimeout(timer)
        if (settled) return
        getCached()
          .then((cached) => {
            if (cached) {
              settled = true
              resolve(cached)
            } else {
              reject(err)
            }
          })
          .catch(() => reject(err))
      })
  })
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstWithTimeout(event, request, '/index.html'))
    return
  }

  event.respondWith(networkFirstWithTimeout(event, request))
})
