<script setup>
import { company } from '~/data/site'
const { copy, locale } = useSiteText()
const { submitInquiry } = useFrappe()
const route = useRoute()

const form = reactive({ name: '', email: '', phone: '', company: '', subject: route.query.product ? `Product inquiry: ${route.query.product}` : '', message: '' })
const sending = ref(false)
const feedback = ref('')
const feedbackType = ref('')

async function sendInquiry() {
  feedback.value = ''
  feedbackType.value = ''

  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    feedback.value = copy.value.common.required
    feedbackType.value = 'error'
    return
  }

  sending.value = true
  try {
    await submitInquiry({ ...form, source: 'ROPOPA website' })
    feedback.value = copy.value.common.success
    feedbackType.value = 'success'
    Object.assign(form, { name: '', email: '', phone: '', company: '', subject: '', message: '' })
  } catch (error) {
    feedback.value = copy.value.common.error
    feedbackType.value = 'error'
  } finally {
    sending.value = false
  }
}

useSeoMeta({ title: 'Contact ROPOPA', description: 'Contact Roshan Poulad Pars for industrial equipment, engineering services and construction projects.' })
defineOgImage('Ropopa.takumi', {
  title: 'Contact ROPOPA',
  description: 'Talk to our team about equipment, engineering services and projects.'
})
</script>

<template>
  <div class="inner-page">
    <section class="page-hero page-hero-contact">
      <div class="page-shell page-hero-content">
        <div class="breadcrumb"><NuxtLink to="/">{{ copy.nav.home }}</NuxtLink><span>/</span><span>{{ copy.nav.contact }}</span></div>
        <span class="eyebrow eyebrow-light"><i></i>{{ copy.contact.eyebrow }}</span>
        <h1>{{ copy.contact.title }}</h1>
        <p>{{ copy.contact.intro }}</p>
      </div>
      <div class="page-hero-image"></div>
    </section>

    <section class="section-pad contact-main-section">
      <div class="page-shell contact-layout">
        <div class="contact-information">
          <span class="eyebrow"><i></i>{{ copy.contact.direct }}</span>
          <h2>{{ locale === 'fa' ? 'در دسترس شما هستیم.' : 'We’re here to help.' }}</h2>
          <p class="contact-lead">{{ copy.contact.intro }}</p>

          <div class="contact-detail-block">
            <span class="detail-index">01</span>
            <div><h3>{{ copy.contact.office }}</h3><p>{{ locale === 'fa' ? company.addressFa : company.addressEn }}</p><small>{{ locale === 'fa' ? 'کد پستی' : 'Postal code' }}: {{ company.postalCode }}</small></div>
          </div>
          <div class="contact-detail-block">
            <span class="detail-index">02</span>
            <div><h3>{{ copy.contact.direct }}</h3><a :href="`tel:${company.mobile}`">{{ company.mobile }}</a><a :href="`tel:${company.landline}`">{{ company.landline }}</a><small>{{ locale === 'fa' ? 'فکس' : 'Fax' }}: {{ company.fax }}</small></div>
          </div>
          <div class="contact-detail-block">
            <span class="detail-index">03</span>
            <div><h3>{{ copy.contact.digital }}</h3><a :href="`mailto:${company.email}`">{{ company.email }}</a><a :href="company.website" target="_blank" rel="noreferrer">{{ company.website.replace('https://', '') }}</a><a :href="company.instagram" target="_blank" rel="noreferrer">Instagram ↗</a></div>
          </div>
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=Roshan+Poulad+Pars+Shiraz" target="_blank" rel="noreferrer">
            {{ locale === 'fa' ? 'مشاهده موقعیت دفتر مرکزی' : 'Find our head office' }} <span>↗</span>
          </a>
        </div>

        <div class="contact-form-panel">
          <div class="form-heading"><span class="eyebrow"><i></i>{{ copy.nav.contact }}</span><h2>{{ copy.contact.formTitle }}</h2><p>{{ copy.contact.formText }}</p></div>
          <form class="contact-form" @submit.prevent="sendInquiry">
            <div class="form-row">
              <label><span>{{ copy.common.name }} *</span><input v-model="form.name" type="text" autocomplete="name" required /></label>
              <label><span>{{ copy.common.email }} *</span><input v-model="form.email" type="email" autocomplete="email" required /></label>
            </div>
            <div class="form-row">
              <label><span>{{ copy.common.phone }}</span><input v-model="form.phone" type="tel" autocomplete="tel" /></label>
              <label><span>{{ copy.common.company }}</span><input v-model="form.company" type="text" autocomplete="organization" /></label>
            </div>
            <label><span>{{ copy.common.subject }}</span><input v-model="form.subject" type="text" /></label>
            <label><span>{{ copy.common.message }} *</span><textarea v-model="form.message" rows="5" required></textarea></label>
            <p v-if="feedback" class="form-feedback" :class="feedbackType">{{ feedback }}</p>
            <button class="button button-dark form-submit" type="submit" :disabled="sending">
              {{ sending ? copy.common.sending : copy.common.send }} <span>↗</span>
            </button>
            <small class="form-note">{{ locale === 'fa' ? 'برای فعال شدن ارسال فرم، متد ثبت درخواست را در تنظیمات اتصال فرپ معرفی کنید.' : 'Form submission requires a Frappe whitelisted method configured in the project environment.' }}</small>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
