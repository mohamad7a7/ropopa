import { forwardFrappeRequest } from '../utils/frappe'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const method = String(config.frappeInquiryMethod || '').trim()

  if (!method) {
    throw createError({
      statusCode: 503,
      statusMessage: 'The Frappe inquiry method has not been configured yet.'
    })
  }

  const payload = await readBody(event)
  return await forwardFrappeRequest(event, method, {
    method: 'POST',
    body: payload
  })
})
