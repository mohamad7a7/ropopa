import { timingSafeEqual } from 'node:crypto'
import { createError, defineEventHandler, getRequestHeader, setResponseHeader } from 'h3'
import { deriveSecret } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const expected = String(config.ogPurgeAdminToken || '')
  const provided = String(getRequestHeader(event, 'x-og-purge-admin-token') || '')

  // Keep the endpoint unavailable unless a separate admin key has been configured.
  if (!expected) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const expectedBuffer = Buffer.from(expected)
  const providedBuffer = Buffer.from(provided)
  const isValid = expectedBuffer.length === providedBuffer.length
    && timingSafeEqual(expectedBuffer, providedBuffer)

  if (!isValid) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  // This is the exact signing key used by Nuxt OG Image for ?purge=... requests.
  const purgeToken = await deriveSecret('nuxt-og-image:url-signing')

  setResponseHeader(event, 'Cache-Control', 'no-store, private, max-age=0')
  setResponseHeader(event, 'Pragma', 'no-cache')
  setResponseHeader(event, 'X-Content-Type-Options', 'nosniff')

  return { purgeToken }
})
