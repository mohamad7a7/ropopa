<script setup>
const props = defineProps({ error: { type: Object, required: true } })
const { locale } = useLocale()
const isNotFound = computed(() => props.error?.statusCode === 404)

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <main class="error-screen">
    <div class="error-mark">ROPOPA<span>.</span></div>
    <span class="eyebrow"><i></i>{{ isNotFound ? '404 / NOT FOUND' : 'SOMETHING WENT WRONG' }}</span>
    <h1>{{ isNotFound ? (locale === 'fa' ? 'این صفحه پیدا نشد.' : 'This page is off the map.') : (locale === 'fa' ? 'مشکلی پیش آمده است.' : 'We hit an unexpected issue.') }}</h1>
    <p>{{ isNotFound ? (locale === 'fa' ? 'نشانی واردشده معتبر نیست یا صفحه جابه‌جا شده است.' : 'The page may have moved, or the address may be incorrect.') : (locale === 'fa' ? 'لطفاً دوباره تلاش کنید یا به صفحه اصلی برگردید.' : 'Please try again or return to the homepage.') }}</p>
    <button class="button button-dark" @click="goHome">{{ locale === 'fa' ? 'بازگشت به خانه' : 'Back to home' }} <span>↗</span></button>
  </main>
</template>

<style scoped>
.error-screen { display:flex; min-height:100vh; flex-direction:column; align-items:flex-start; justify-content:center; padding:8vw; color:#142122; background:#f5f5f0; }
.error-mark { margin-bottom:70px; font-family:Manrope,sans-serif; font-size:20px; font-weight:800; letter-spacing:.15em; }
.error-mark span { color:#b8d653; }
.error-screen h1 { max-width:760px; margin:22px 0 12px; font-family:Manrope,sans-serif; font-size:clamp(44px,7vw,82px); font-weight:600; letter-spacing:-.06em; line-height:1.02; }
.error-screen p { max-width:500px; margin:0 0 28px; color:#737c78; }
html[dir=rtl] .error-screen { font-family:Vazirmatn,sans-serif; text-align:right; }
</style>
