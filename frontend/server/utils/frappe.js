export async function forwardFrappeRequest(event, method, options = {}) {
  const config = useRuntimeConfig(event)
  const baseUrl = String(config.frappeBaseUrl || '').replace(/\/$/, '')
  const allowedMethods = String(config.frappeAllowedMethods || '')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean)

  if (!baseUrl) {
    throw createError({ statusCode: 503, statusMessage: 'Frappe base URL is not configured.' })
  }

  if (!method || !allowedMethods.includes(method)) {
    throw createError({ statusCode: 403, statusMessage: 'This Frappe method is not in the server allowlist.' })
  }

  const requestMethod = options.method || event.method || 'GET'
  const incomingHeaders = getRequestHeaders(event)
  const headers = {}

  for (const key of ['cookie', 'x-frappe-csrf-token', 'authorization', 'accept', 'content-type']) {
    if (incomingHeaders[key]) headers[key] = incomingHeaders[key]
  }

  const requestOptions = {
    method: requestMethod,
    headers,
    query: options.query ?? (requestMethod === 'GET' ? getQuery(event) : undefined)
  }

  if (options.body !== undefined) {
    requestOptions.body = options.body
  } else if (requestMethod !== 'GET' && requestMethod !== 'HEAD') {
    requestOptions.body = await readBody(event)
  }

  return await $fetch(`${baseUrl}/api/method/${method}`, requestOptions)
}
