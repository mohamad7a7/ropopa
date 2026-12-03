<script setup>
import { sectors, partners, clients, localized } from '~/data/site'
const { copy, locale } = useSiteText()
useSeoMeta({ title: 'About ROPOPA', description: 'Learn about Roshan Poulad Pars and its industrial, construction and design capabilities.' })
defineOgImage('Ropopa.takumi', {
  title: 'About ROPOPA',
  description: 'Discover Roshan Poulad Pars, our approach, capabilities and partner network.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-about">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.about }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.about.eyebrow }}</span>
        <h1>{{ copy.about.title }}</h1>
        <p>{{ copy.about.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad">
      <div class="page-shell about-manifesto">
        <div class="manifesto-aside"><span>ROPOPA / 01</span><i></i><span>{{ locale === 'fa' ? 'نگاه ما' : 'OUR APPROACH' }}</span></div>
        <div class="manifesto-main">
          <span class="eyebrow"><i></i>{{ copy.about.areasTitle }}</span>
          <h2>{{ copy.about.missionTitle }}</h2>
          <p>{{ copy.about.missionText }}</p>
        </div>
        <div class="manifesto-image"></div>
      </div>
    </section>

    <section class="section-pad section-muted">
      <div class="page-shell">
        <SectionHeading :eyebrow="copy.about.areasTitle" :title="copy.home.pillarsTitle" />
        <div class="about-sector-list">
          <NuxtLink v-for="sector in sectors" :key="sector.slug" :to="`/services#${sector.slug}`" class="about-sector-row">
            <span>{{ sector.number }}</span>
            <h3>{{ localized(sector, locale, 'title') }}</h3>
            <p>{{ localized(sector, locale, 'text') }}</p>
            <b>↗</b>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="page-shell">
        <SectionHeading :eyebrow="copy.about.valuesTitle" :title="copy.about.valuesTitle" />
        <div class="values-grid">
          <article class="value-card"><span>01</span><h3>{{ copy.about.value1 }}</h3><p>{{ copy.about.value1Text }}</p></article>
          <article class="value-card"><span>02</span><h3>{{ copy.about.value2 }}</h3><p>{{ copy.about.value2Text }}</p></article>
          <article class="value-card"><span>03</span><h3>{{ copy.about.value3 }}</h3><p>{{ copy.about.value3Text }}</p></article>
        </div>
      </div>
    </section>

    <section class="partners-section partners-section-inner">
      <div class="page-shell partners-heading"><span class="eyebrow"><i></i>{{ copy.home.partnersTitle }}</span></div>
      <PartnerStrip />
      <div class="page-shell client-list">
        <span class="eyebrow"><i></i>{{ locale === 'fa' ? 'بخشی از صنایع و سازمان‌های همکار' : 'SELECTED CLIENTS & INDUSTRIES' }}</span>
        <div class="client-name-grid"><span v-for="client in clients" :key="client">{{ client }}</span></div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
