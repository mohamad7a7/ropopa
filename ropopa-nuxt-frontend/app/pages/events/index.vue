<script setup>
import { events, localized } from '~/data/site'
const { copy, locale } = useSiteText()
const { getCollection } = useFrappe()
const { data: eventList } = await useAsyncData('ropopa-events', () => getCollection('events', events), { default: () => events })
const list = computed(() => Array.isArray(eventList.value) && eventList.value.length ? eventList.value : events)
useSeoMeta({ title: 'News & Events', description: 'News, events and industry gatherings from the ROPOPA team.' })
defineOgImage('Ropopa.takumi', {
  title: 'News & Events',
  description: 'News, exhibitions and industry gatherings from the ROPOPA team.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-events">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.events }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.events.eyebrow }}</span>
        <h1>{{ copy.events.title }}</h1>
        <p>{{ copy.events.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad">
      <div class="page-shell">
        <SectionHeading :eyebrow="copy.events.archive" :title="copy.events.archive" />
        <div class="events-grid">
          <article v-for="event in list" :key="event.slug" class="event-card">
            <div class="event-image" :style="{ backgroundImage: `url('${event.image}')` }"><span>{{ event.date }}</span></div>
            <div class="event-content">
              <span class="eyebrow"><i></i>{{ localized(event, locale, 'location') }}</span>
              <h2>{{ localized(event, locale, 'title') }}</h2>
              <p>{{ localized(event, locale, 'text') }}</p>
              <NuxtLink to="/contact" class="underlined-link">{{ copy.common.contactUs }} <b>↗</b></NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>
    <div class="page-shell contact-band-wrap"><ContactBand /></div>
  </div>
</template>
