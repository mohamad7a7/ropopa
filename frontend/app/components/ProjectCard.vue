<script setup>
import { localized } from '~/data/site'
const props = defineProps({ project: { type: Object, required: true } })
const { locale } = useSiteText()
</script>

<template>
  <NuxtLink :to="`/projects#${project.slug}`" class="project-card" :id="project.slug">
    <div class="project-card-image" :style="{ backgroundImage: `url('${project.image}')` }">
      <span>{{ localized(project, locale, 'category') }}</span>
      <b>↗</b>
    </div>
    <div class="project-card-content">
      <h3>{{ localized(project, locale, 'title') }}</h3>
      <p>{{ localized(project, locale, 'description') }}</p>
    </div>
  </NuxtLink>
</template>
