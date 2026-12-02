<script setup>
import { localized } from '~/data/site'
const props = defineProps({ product: { type: Object, required: true } })
const { locale, copy } = useSiteText()
</script>

<template>
  <NuxtLink :to="`/products/${product.slug}`" class="product-card">
    <div class="product-card-image" :style="{ backgroundImage: `url('${product.image}')` }">
      <span>{{ product.category }}</span>
      <b>↗</b>
    </div>
    <div class="product-card-content">
      <h3>{{ localized(product, locale, 'title') }}</h3>
      <p>{{ localized(product, locale, 'text') }}</p>
      <div class="product-model">{{ product.model }}</div>
    </div>
  </NuxtLink>
</template>
