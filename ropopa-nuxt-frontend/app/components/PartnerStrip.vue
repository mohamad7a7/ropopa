<script setup>
import { partners } from '~/data/site'
</script>

<template>
  <div class="partner-strip" aria-label="Selected technology partners">
    <div class="partner-track">
      <span v-for="(partner, index) in [...partners, ...partners]" :key="`${partner}-${index}`">{{ partner }}</span>
    </div>
  </div>
</template>
