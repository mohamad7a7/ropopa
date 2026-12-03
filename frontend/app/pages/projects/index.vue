<script setup>
import { projects, localized } from '~/data/site'
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const { data: projectList } = await useAsyncData('ropopa-projects', () => getCollection('projects', projects), { default: () => projects })
const list = computed(() => Array.isArray(projectList.value) && projectList.value.length ? projectList.value : projects)
useSeoMeta({ title: 'Projects', description: 'Explore ROPOPA project disciplines and focus areas across industrial control and the built environment.' })
defineOgImage('Ropopa.takumi', {
  title: 'Projects',
  description: 'Selected project disciplines across industrial control and the built environment.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-projects">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.projects }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.projects.eyebrow }}</span>
        <h1>{{ copy.projects.title }}</h1>
        <p>{{ copy.projects.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad">
      <div class="page-shell">
        <div class="project-intro-row">
          <SectionHeading :eyebrow="copy.projects.professional" :title="copy.projects.professional" />
          <p>{{ copy.projects.note }}</p>
        </div>
        <div class="project-grid catalog-grid">
          <ProjectCard v-for="project in list" :key="project.slug" :project="project" />
        </div>
        <div class="student-project-panel">
          <div><span class="eyebrow"><i></i>{{ copy.projects.student }}</span><h2>{{ locale === 'fa' ? 'استعدادهای نو، نگاه‌های تازه' : 'New talent. Fresh perspectives.' }}</h2></div>
          <p>{{ locale === 'fa' ? 'بخش پروژه‌های دانشجویی برای نمایش آثار و دستاوردهای منتخب دانشجویان در نظر گرفته شده است.' : 'A dedicated space for selected student work and emerging ideas. Add student project entries from the Frappe content system.' }}</p>
        </div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
