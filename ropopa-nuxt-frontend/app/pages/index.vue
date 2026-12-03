<script setup>
import { sectors, services, products, projects, localized } from '~/data/site'
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()

const { data: featuredProducts } = await useAsyncData('ropopa-home-products', () => getCollection('products', products.slice(0, 3)), { default: () => products.slice(0, 3) })
const { data: featuredProjects } = await useAsyncData('ropopa-home-projects', () => getCollection('projects', projects.slice(0, 3)), { default: () => projects.slice(0, 3) })

useSeoMeta({
  title: 'Engineering & Industrial Solutions',
  description: 'ROPOPA connects engineering insight, trusted technology and thoughtful design across industrial supply, construction and design.'
})
defineOgImage('Ropopa.takumi', {
  title: 'Engineering & Industrial Solutions',
  description: 'Industrial supply, construction and thoughtful design by Roshan Poulad Pars.'
})
</script>

<template>
  <div class="home-page">
    <section class="hero-section">
      <div class="hero-backdrop"></div>
      <div class="page-shell hero-grid">
        <div class="hero-copy">
          <span class="hero-eyebrow"><i></i>{{ copy.hero.eyebrow }}</span>
          <h1 v-html="copy.hero.title"></h1>
          <p>{{ copy.hero.description }}</p>
          <div class="hero-actions">
            <NuxtLink to="/services" class="button button-accent">{{ copy.hero.primary }} <span>↗</span></NuxtLink>
            <NuxtLink to="/contact" class="text-link text-link-light">{{ copy.hero.secondary }} <b>↗</b></NuxtLink>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-image-main"></div>
          <div class="hero-image-small"></div>
          <div class="hero-vertical-label">{{ copy.hero.vertical }}</div>
          <div class="hero-floating-note">
            <span class="note-mark">R.</span>
            <span>{{ copy.hero.sideLabel }}</span>
            <b>01 — 03</b>
          </div>
        </div>
        <div class="hero-bottom-line">
          <span>01 / 03</span>
          <span>{{ locale === 'fa' ? 'روشن پولاد پارس' : 'ROSHAN POULAD PARS' }}</span>
          <a href="#intro">{{ locale === 'fa' ? 'پایین بروید' : 'SCROLL TO DISCOVER' }} <b>↓</b></a>
        </div>
      </div>
      <div class="hero-watermark">R</div>
    </section>

    <section id="intro" class="intro-section section-pad">
      <div class="page-shell intro-grid">
        <div class="intro-index"><span>01</span><i></i><small>ROPOPA / PROFILE</small></div>
        <div class="intro-main">
          <span class="eyebrow"><i></i>{{ copy.home.introEyebrow }}</span>
          <h2>{{ copy.home.introTitle }}</h2>
          <p>{{ copy.home.introText }}</p>
          <NuxtLink to="/about" class="underlined-link">{{ copy.common.discover }} <b>↗</b></NuxtLink>
        </div>
        <div class="intro-stamp">
          <div class="stamp-circle"><span>ROPOPA</span><b>R</b><span>ENGINEERING · COMMERCE</span></div>
        </div>
      </div>
    </section>

    <section class="sectors-section section-pad section-muted">
      <div class="page-shell">
        <SectionHeading :eyebrow="copy.home.pillarsEyebrow" :title="copy.home.pillarsTitle" :description="copy.services.intro" />
        <div class="sector-grid">
          <NuxtLink v-for="sector in sectors" :key="sector.slug" :to="`/services#${sector.slug}`" class="sector-card">
            <div class="sector-image" :style="{ backgroundImage: `url('${sector.image}')` }"></div>
            <div class="sector-overlay"></div>
            <div class="sector-top"><span>{{ sector.number }}</span><b>↗</b></div>
            <div class="sector-content">
              <h3>{{ localized(sector, locale, 'title') }}</h3>
              <p>{{ localized(sector, locale, 'text') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="services-section section-pad">
      <div class="page-shell">
        <div class="section-heading-row">
          <SectionHeading :eyebrow="copy.services.eyebrow" :title="copy.home.servicesTitle" :description="copy.services.intro" />
          <NuxtLink to="/services" class="round-link" :aria-label="copy.common.viewAll">↗</NuxtLink>
        </div>
        <div class="service-grid-home">
          <ServiceCard v-for="service in services.slice(0, 4)" :key="service.slug" :service="service" />
        </div>
        <div class="section-bottom-link"><NuxtLink to="/services" class="underlined-link">{{ copy.common.viewAll }} {{ copy.nav.services }} <b>↗</b></NuxtLink></div>
      </div>
    </section>

    <section class="product-feature-section section-pad dark-section">
      <div class="page-shell">
        <div class="section-heading-row">
          <SectionHeading :eyebrow="copy.home.productsEyebrow" :title="copy.home.productsTitle" :description="copy.products.catalogNote" :light="true" />
          <NuxtLink to="/products" class="round-link round-link-light" :aria-label="copy.common.viewAll">↗</NuxtLink>
        </div>
        <div class="product-grid-home">
          <ProductCard v-for="product in featuredProducts" :key="product.slug" :product="product" />
        </div>
        <div class="section-bottom-link"><NuxtLink to="/products" class="underlined-link underlined-link-light">{{ copy.common.explore }} {{ copy.nav.products }} <b>↗</b></NuxtLink></div>
      </div>
    </section>

    <section class="projects-section section-pad">
      <div class="page-shell">
        <div class="section-heading-row">
          <SectionHeading :eyebrow="copy.home.projectsEyebrow" :title="copy.home.projectsTitle" :description="copy.projects.intro" />
          <NuxtLink to="/projects" class="round-link" :aria-label="copy.common.viewAll">↗</NuxtLink>
        </div>
        <div class="project-grid-home">
          <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" />
        </div>
        <div class="section-bottom-link"><NuxtLink to="/projects" class="underlined-link">{{ copy.common.viewAll }} {{ copy.nav.projects }} <b>↗</b></NuxtLink></div>
      </div>
    </section>

    <section class="partners-section">
      <div class="page-shell partners-heading">
        <span class="eyebrow"><i></i>{{ copy.home.partnersTitle }}</span>
        <span class="partner-caption">SELECTED PARTNERS & TECHNOLOGY BRANDS</span>
      </div>
      <PartnerStrip />
    </section>

    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
