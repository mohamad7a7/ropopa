<script setup>
const { copy } = useSiteText()
defineProps({ compact: { type: Boolean, default: false } })
</script>

<template>
  <section class="contact-band" :class="{ 'contact-band-compact': compact }">
    <div class="contact-band-orbit orbit-one"></div>
    <div class="contact-band-orbit orbit-two"></div>
    <div class="contact-band-content">
      <span class="eyebrow eyebrow-dark"><i></i>{{ copy.nav.contact }}</span>
      <h2>{{ copy.home.ctaTitle }}</h2>
      <p>{{ copy.home.ctaText }}</p>
    </div>
    <NuxtLink to="/contact" class="button button-dark">
      {{ copy.common.contactUs }} <span>↗</span>
    </NuxtLink>
  </section>
</template>
