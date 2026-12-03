<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' },
  light: { type: Boolean, default: false }
})
</script>

<template>
  <div class="section-heading" :class="[`align-${align}`, { 'heading-light': light }]">
    <span v-if="eyebrow" class="eyebrow"><i></i>{{ eyebrow }}</span>
    <h2 v-html="title"></h2>
    <p v-if="description">{{ description }}</p>
  </div>
</template>
