<script setup>
import { products, localized } from '~/data/site'
const route = useRoute()
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const { data: productList } = await useAsyncData(`ropopa-product-${route.params.slug}`, () => getCollection('products', products), { default: () => products })
const product = computed(() => (Array.isArray(productList.value) ? productList.value : products).find(item => item.slug === route.params.slug))

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found' })
}

useSeoMeta({
  title: () => `${localized(product.value, locale.value, 'title')} — ROPOPA`,
  description: () => localized(product.value, locale.value, 'text')
})
defineOgImage('Ropopa.takumi', {
  title: localized(product.value, locale.value, 'title'),
  description: localized(product.value, locale.value, 'text')
})
</script>

<template>
  <div class="inner-page">
    <section class="detail-hero product-detail-hero">
      <div class="page-shell detail-hero-grid">
        <div class="detail-hero-copy">
          <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><NuxtLink to="/products">{{ copy.nav.products }}</NuxtLink><span>/</span><span>{{ localized(product, locale, 'title') }}</span></div>
          <span class="eyebrow"><i></i>{{ product.category }}</span>
          <h1>{{ localized(product, locale, 'title') }}</h1>
          <p>{{ localized(product, locale, 'text') }}</p>
          <div class="product-model detail-model">{{ product.model }}</div>
          <NuxtLink :to="`/contact?product=${product.slug}`" class="button button-dark">{{ copy.products.request }} <span>↗</span></NuxtLink>
        </div>
        <div class="detail-hero-image" :style="{ backgroundImage: `url('${product.image}')` }"></div>
      </div>
    </section>

    <section class="section-pad section-muted">
      <div class="page-shell detail-lower">
        <div><span class="eyebrow"><i></i>{{ locale === 'fa' ? 'استعلام فنی' : 'TECHNICAL INQUIRY' }}</span><h2>{{ locale === 'fa' ? 'مشخصات را بر اساس نیاز پروژه بررسی می‌کنیم.' : 'Let’s match the specification to your project.' }}</h2></div>
        <div><p>{{ copy.products.catalogNote }}</p><NuxtLink :to="`/contact?product=${product.slug}`" class="underlined-link">{{ copy.common.requestQuote }} <b>↗</b></NuxtLink></div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
