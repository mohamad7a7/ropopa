<script setup>
import { services, localized } from '~/data/site'
const route = useRoute()
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const { data: serviceList } = await useAsyncData(`ropopa-service-${route.params.slug}`, () => getCollection('services', services), { default: () => services })
const service = computed(() => (Array.isArray(serviceList.value) ? serviceList.value : services).find(item => item.slug === route.params.slug))

if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found' })
}

useSeoMeta({
  title: () => `${localized(service.value, locale.value, 'title')} — ROPOPA`,
  description: () => localized(service.value, locale.value, 'short')
})
defineOgImage('Ropopa.takumi', {
  title: localized(service.value, locale.value, 'title'),
  description: localized(service.value, locale.value, 'short')
})
</script>

<template>
  <div class="inner-page">
    <section class="detail-hero">
      <div class="page-shell detail-hero-grid">
        <div class="detail-hero-copy">
          <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><NuxtLink to="/services">{{ copy.nav.services }}</NuxtLink><span>/</span><span>{{ localized(service, locale, 'title') }}</span></div>
          <span class="eyebrow"><i></i>{{ service.category === 'industrial' ? copy.common.industrial : service.category === 'construction' ? copy.common.construction : copy.common.design }}</span>
          <h1>{{ localized(service, locale, 'title') }}</h1>
          <p>{{ localized(service, locale, 'description') }}</p>
          <NuxtLink to="/contact" class="button button-dark">{{ copy.common.requestQuote }} <span>↗</span></NuxtLink>
        </div>
        <div class="detail-hero-image" :style="{ backgroundImage: `url('${service.image}')` }"></div>
      </div>
    </section>

    <section class="section-pad section-muted">
      <div class="page-shell detail-lower">
        <div><span class="eyebrow"><i></i>{{ locale === 'fa' ? 'رویکرد ما' : 'OUR APPROACH' }}</span><h2>{{ locale === 'fa' ? 'راهکار متناسب با شرایط پروژه' : 'A solution shaped around your context.' }}</h2></div>
        <div><p>{{ localized(service, locale, 'description') }}</p><NuxtLink to="/services" class="underlined-link">{{ copy.common.back }} <b>↗</b></NuxtLink></div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
