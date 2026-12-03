<script setup>
import { products, localized } from '~/data/site'
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const search = ref('')
const activeCategory = ref('all')
const { data: productList } = await useAsyncData('ropopa-products', () => getCollection('products', products), { default: () => products })
const list = computed(() => Array.isArray(productList.value) && productList.value.length ? productList.value : products)
const categories = computed(() => ['all', ...new Set(list.value.map(product => product.category))])
const filteredProducts = computed(() => list.value.filter(product => {
  const matchesCategory = activeCategory.value === 'all' || product.category === activeCategory.value
  const title = localized(product, locale.value, 'title').toLowerCase()
  const model = String(product.model || '').toLowerCase()
  const matchesSearch = `${title} ${model}`.includes(search.value.toLowerCase())
  return matchesCategory && matchesSearch
}))

useSeoMeta({ title: 'Products & Industrial Equipment', description: 'Explore ROPOPA product categories for instrumentation, safety, electrical and mechanical equipment.' })
defineOgImage('Ropopa.takumi', {
  title: 'Products & Industrial Equipment',
  description: 'Explore instrumentation, safety, electrical and mechanical equipment.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-products">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.products }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.products.eyebrow }}</span>
        <h1>{{ copy.products.title }}</h1>
        <p>{{ copy.products.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad">
      <div class="page-shell">
        <div class="catalog-toolbar">
          <div class="catalog-intro"><span class="eyebrow"><i></i>{{ copy.products.categoriesTitle }}</span><p>{{ copy.products.catalogNote }}</p></div>
          <label class="catalog-search"><span>⌕</span><input v-model="search" type="search" :placeholder="locale === 'fa' ? 'جست‌وجوی محصول یا مدل' : 'Search products or models'" /></label>
        </div>

        <div class="category-filter">
          <button v-for="category in categories" :key="category" :class="{ active: activeCategory === category }" @click="activeCategory = category">
            {{ category === 'all' ? copy.common.all : category }}
          </button>
        </div>

        <div class="product-grid catalog-grid">
          <ProductCard v-for="product in filteredProducts" :key="product.slug" :product="product" />
        </div>
        <div v-if="!filteredProducts.length" class="empty-state">
          <span>⌕</span><h3>{{ locale === 'fa' ? 'محصولی پیدا نشد' : 'No products found' }}</h3><p>{{ locale === 'fa' ? 'عبارت جست‌وجو یا دسته‌بندی را تغییر دهید.' : 'Try adjusting your search or category filter.' }}</p>
        </div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
