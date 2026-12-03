<script setup>
import { services, sectors, localized } from '~/data/site'
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const { data: serviceList } = await useAsyncData('ropopa-services', () => getCollection('services', services), { default: () => services })
const list = computed(() => Array.isArray(serviceList.value) && serviceList.value.length ? serviceList.value : services)

useSeoMeta({ title: 'Services & Capabilities', description: 'Industrial engineering, building design, architecture and product design capabilities by ROPOPA.' })
defineOgImage('Ropopa.takumi', {
  title: 'Services & Capabilities',
  description: 'Industrial engineering, construction, architecture and product design.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-services">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.services }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.services.eyebrow }}</span>
        <h1>{{ copy.services.title }}</h1>
        <p>{{ copy.services.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad">
      <div class="page-shell service-category-block" id="industrial">
        <div class="service-category-intro">
          <span class="category-number">01</span>
          <span class="eyebrow"><i></i>{{ copy.common.industrial }}</span>
          <h2>{{ copy.services.industrialTitle }}</h2>
          <p>{{ copy.services.industrialText }}</p>
        </div>
        <div class="service-grid-list">
          <ServiceCard v-for="service in list.filter(item => item.category === 'industrial')" :key="service.slug" :service="service" compact />
        </div>
      </div>

      <div class="page-shell service-category-block" id="construction">
        <div class="service-category-intro">
          <span class="category-number">02</span>
          <span class="eyebrow"><i></i>{{ copy.common.construction }}</span>
          <h2>{{ copy.services.constructionTitle }}</h2>
          <p>{{ copy.services.constructionText }}</p>
        </div>
        <div class="service-grid-list">
          <ServiceCard v-for="service in list.filter(item => item.category === 'construction')" :key="service.slug" :service="service" compact />
        </div>
      </div>

      <div class="page-shell service-category-block" id="design">
        <div class="service-category-intro">
          <span class="category-number">03</span>
          <span class="eyebrow"><i></i>{{ copy.common.design }}</span>
          <h2>{{ copy.services.furnitureTitle }}</h2>
          <p>{{ copy.services.furnitureText }}</p>
        </div>
        <div class="service-grid-list">
          <ServiceCard v-for="service in list.filter(item => item.category === 'design')" :key="service.slug" :service="service" compact />
        </div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
