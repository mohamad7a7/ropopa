export function useFrappe() {
  const config = useRuntimeConfig()

  async function getCollection(resource, fallback = []) {
    const method = config.public.frappeMethods?.[resource]
    if (!method) return fallback

    try {
      const response = await $fetch(`/api/frappe/${encodeURIComponent(method)}`)
      const result = response?.message ?? response?.data ?? response
      return Array.isArray(result) && result.length ? result : fallback
    } catch (error) {
      console.warn(`ROPOPA: could not load ${resource} from Frappe. Using bundled preview content.`, error)
      return fallback
    }
  }

  async function submitInquiry(payload) {
    return await $fetch('/api/inquiry', {
      method: 'POST',
      body: payload
    })
  }

  return { getCollection, submitInquiry }
}
