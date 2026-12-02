<script setup>
const { copy, locale, setLocale } = useSiteText()
const mobileOpen = ref(false)
const route = useRoute()

const navigation = computed(() => [
  { label: copy.value.nav.home, to: '/' },
  { label: copy.value.nav.about, to: '/about' },
  { label: copy.value.nav.services, to: '/services' },
  { label: copy.value.nav.products, to: '/products' },
  { label: copy.value.nav.projects, to: '/projects' },
  { label: copy.value.nav.events, to: '/events' }
])

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header class="site-header">
    <div class="header-inner page-shell">
      <NuxtLink to="/" class="brand-mark" aria-label="ROPOPA home">
        <span class="brand-symbol"><span></span><span></span><span></span></span>
        <span class="brand-word">ROPOPA<small>ROSHAN POULAD PARS</small></span>
      </NuxtLink>

      <nav class="desktop-nav" :aria-label="copy.nav.home">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to" active-class="is-active" :exact-active-class="item.to === '/' ? 'is-active' : ''">
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <div class="language-switch" aria-label="Language">
          <button :class="{ active: locale === 'en' }" @click="setLocale('en')">EN</button>
          <span></span>
          <button :class="{ active: locale === 'fa' }" @click="setLocale('fa')">فا</button>
        </div>
        <NuxtLink to="/contact" class="header-cta">
          <span>{{ copy.nav.getInTouch }}</span><b>↗</b>
        </NuxtLink>
        <button class="menu-toggle" :aria-expanded="mobileOpen" aria-label="Toggle navigation" @click="mobileOpen = !mobileOpen">
          <span></span><span></span>
        </button>
      </div>
    </div>

    <Transition name="menu-drop">
      <nav v-if="mobileOpen" class="mobile-nav page-shell">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}<span>↗</span></NuxtLink>
        <NuxtLink to="/contact" class="mobile-contact">{{ copy.nav.getInTouch }}<span>↗</span></NuxtLink>
      </nav>
    </Transition>
  </header>
</template>
