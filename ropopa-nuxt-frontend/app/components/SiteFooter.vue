<script setup>
import { company, sectors, localized } from '~/data/site'
const { copy, locale } = useSiteText()
</script>

<template>
  <footer class="site-footer">
    <div class="page-shell footer-main">
      <div class="footer-brand-column">
        <NuxtLink to="/" class="brand-mark brand-mark-footer">
          <span class="brand-symbol"><span></span><span></span><span></span></span>
          <span class="brand-word">ROPOPA<small>ROSHAN POULAD PARS</small></span>
        </NuxtLink>
        <p>{{ copy.footer.statement }}</p>
        <div class="footer-socials">
          <a :href="company.instagram" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a :href="company.linkedin" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div class="footer-column">
        <h3>{{ copy.footer.explore }}</h3>
        <NuxtLink to="/about">{{ copy.nav.about }}</NuxtLink>
        <NuxtLink to="/services">{{ copy.nav.services }}</NuxtLink>
        <NuxtLink to="/products">{{ copy.nav.products }}</NuxtLink>
        <NuxtLink to="/projects">{{ copy.nav.projects }}</NuxtLink>
        <NuxtLink to="/events">{{ copy.nav.events }}</NuxtLink>
      </div>

      <div class="footer-column">
        <h3>{{ copy.footer.capabilities }}</h3>
        <NuxtLink v-for="sector in sectors" :key="sector.slug" :to="`/services#${sector.slug}`">
          {{ localized(sector, locale, 'title') }}
        </NuxtLink>
      </div>

      <div class="footer-column footer-contact">
        <h3>{{ copy.footer.contact }}</h3>
        <a :href="`mailto:${company.email}`">{{ company.email }}</a>
        <a :href="`tel:${company.mobile}`">{{ company.mobile }}</a>
        <a :href="`tel:${company.landline}`">{{ company.landline }}</a>
        <p>{{ locale === 'fa' ? company.addressFa : company.addressEn }}</p>
      </div>
    </div>

    <div class="page-shell footer-bottom">
      <span>© {{ new Date().getFullYear() }} ROPOPA. {{ copy.footer.rights }}</span>
      <a href="#top">{{ locale === 'fa' ? 'بازگشت به بالا' : 'Back to top' }} ↑</a>
    </div>
  </footer>
</template>
