import { forwardFrappeRequest } from '../../utils/frappe'

export default defineEventHandler(async (event) => {
  const method = getRouterParam(event, 'method')
  return await forwardFrappeRequest(event, method)
})
