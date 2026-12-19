<template>
  <div id="work-with-me">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      compact
      eyebrow="Work with me"
      title="Have it built on a platform that already runs"
      tagline="Sign-in, tenants, data, schedules and deployment are already live, so the work goes into what is specific to your project."
      :image="glassBuilding"
    ></PageHero>

    <div class="container mx-auto max-w-2xl px-6 py-12">
      <p class="mb-8 text-lg text-slate-700">
        Tell me what it should do. I read every request and reply by email. Only your email is required.
      </p>

      <p v-if="submitted" class="work-with-me-thanks rounded-md bg-green-50 p-6 text-lg">
        Thanks. I'll read this and reply by email.
      </p>

      <form v-else class="flex flex-col gap-6" novalidate @submit.prevent="submit">
        <va-input v-model="form.email" type="email" label="Email" maxlength="254" />
        <va-input v-model="form.name" label="Your name" maxlength="100" />
        <va-input v-model="form.business" label="Company or project" maxlength="500" />
        <va-textarea v-model="form.task" label="What do you want built?" maxlength="2000" autosize />
        <div class="honeypot" aria-hidden="true">
          <label for="website">Website</label>
          <input id="website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
        </div>
        <va-alert v-if="errorMessage" color="danger">{{ errorMessage }}</va-alert>
        <div>
          <va-button color="primary" :disabled="submitting" @click="submit">Send</va-button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { glassBuilding } from '../images.js'

const INVALID_EMAIL_MESSAGE = 'Please add a valid email so I can reply.'
const RESPONSE_MESSAGES = {
  400: INVALID_EMAIL_MESSAGE,
  429: 'Too many requests from your network. Please try again in an hour.'
}
const FALLBACK_MESSAGE = 'Something went wrong. Please email feedback@trevorism.com instead.'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const form = reactive({ name: '', email: '', business: '', task: '', website: '' })
const submitting = ref(false)
const submitted = ref(false)
const errorMessage = ref('')

async function submit() {
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errorMessage.value = INVALID_EMAIL_MESSAGE
    return
  }
  submitting.value = true
  errorMessage.value = ''
  try {
    await axios.post('/api/assessment', { ...form })
    submitted.value = true
  } catch (error) {
    errorMessage.value = RESPONSE_MESSAGES[error.response?.status] ?? FALLBACK_MESSAGE
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.honeypot {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>
