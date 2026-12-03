export default defineNuxtConfig({
  compatibilityDate: '2026-12-02',
  modules: ['nuxt-og-image'],
  site: {
    url: process.env.NUXT_SITE_URL || 'http://frappe.localhost:3000',
    name: 'ROPOPA'
  },
  ogImage: {
    enabled: true,
    cacheMaxAgeSeconds: 60 * 60 * 24 * 3,
    security: {
      strict: true
    }
  },
  devtools: { enabled: true },
  ssr: true,
  devServer: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: (process.env.NUXT_ALLOWED_HOSTS || 'frappe.localhost,ropopa.localhost').split(',').map(value => value.trim()).filter(Boolean)
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'ROPOPA | Engineering & Industrial Solutions',
      titleTemplate: '%s — ROPOPA',
      meta: [
        { name: 'description', content: 'Engineering, industrial supply and construction solutions by Roshan Poulad Pars.' },
        { name: 'theme-color', content: '#101b1c' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;600;700;800&display=swap' }
      ]
    }
  },
  runtimeConfig: {
    frappeBaseUrl: process.env.NUXT_FRAPPE_BASE_URL || 'http://frappe.localhost:8000',
    frappeAllowedMethods: process.env.NUXT_FRAPPE_ALLOWED_METHODS || '',
    frappeInquiryMethod: process.env.NUXT_FRAPPE_INQUIRY_METHOD || '',
    ogPurgeAdminToken: process.env.NUXT_OG_PURGE_ADMIN_TOKEN || '',
    public: {
      frappeMethods: {
        services: process.env.NUXT_PUBLIC_FRAPPE_METHODS_SERVICES || '',
        products: process.env.NUXT_PUBLIC_FRAPPE_METHODS_PRODUCTS || '',
        projects: process.env.NUXT_PUBLIC_FRAPPE_METHODS_PROJECTS || '',
        events: process.env.NUXT_PUBLIC_FRAPPE_METHODS_EVENTS || ''
      }
    }
  }
})
