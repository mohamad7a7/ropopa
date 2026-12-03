import { computed } from 'vue'

export function useLocale() {
  const locale = useCookie('ropopa_locale', {
    default: () => 'en',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 180
  })

  const direction = computed(() => locale.value === 'fa' ? 'rtl' : 'ltr')
  const isPersian = computed(() => locale.value === 'fa')

  function setLocale(value) {
    locale.value = value === 'fa' ? 'fa' : 'en'
  }

  return { locale, direction, isPersian, setLocale }
}
