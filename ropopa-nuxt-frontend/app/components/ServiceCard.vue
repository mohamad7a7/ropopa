<script setup>
import { localized } from '~/data/site'
const props = defineProps({ service: { type: Object, required: true }, compact: { type: Boolean, default: false } })
const { locale, copy } = useSiteText()
</script>

<template>
  <NuxtLink :to="`/services/${service.slug}`" class="service-card" :class="{ compact }">
    <div class="service-card-image" :style="{ backgroundImage: `url('${service.image}')` }">
      <span class="service-icon">{{ service.icon }}</span>
      <span class="card-arrow">↗</span>
    </div>
    <div class="service-card-content">
      <span class="service-category">{{ service.category === 'industrial' ? copy.common.industrial : service.category === 'construction' ? copy.common.construction : copy.common.design }}</span>
      <h3>{{ localized(service, locale, 'title') }}</h3>
      <p>{{ localized(service, locale, 'short') }}</p>
      <span class="text-link">{{ copy.services.details }} <b>↗</b></span>
    </div>
  </NuxtLink>
</template>
