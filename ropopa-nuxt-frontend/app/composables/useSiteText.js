import { computed } from 'vue'
import { translations } from '~/data/translations'

export function useSiteText() {
  const { locale } = useLocale()
  const copy = computed(() => translations[locale.value] || translations.en)
  return { copy, locale }
}
