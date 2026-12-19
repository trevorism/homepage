<template>
  <div id="pricing">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      compact
      eyebrow="Pricing"
      title="Read it for free. Build on it for $10 a month."
      tagline="The source, docs and API specs are public. A tenant gives your app its own space on the live platform."
      :image="dollars"
    ></PageHero>

    <section class="container mx-auto px-6 py-12 sm:py-16">
      <ul class="grid gap-6 lg:grid-cols-3">
        <li
          v-for="plan in plans"
          :key="plan.name"
          class="plan flex flex-col rounded-lg border p-6 sm:p-8"
          :class="plan.featured ? 'border-sky-500 shadow-lg ring-1 ring-sky-500' : 'border-slate-200 shadow-sm'"
        >
          <h2 class="text-xl font-bold text-slate-900">{{ plan.name }}</h2>
          <p class="my-4 text-3xl font-bold text-slate-900">{{ plan.price }}</p>
          <p class="mb-6 flex-1 text-slate-600">{{ plan.includes }}</p>
          <router-link v-if="plan.to" :to="plan.to" :class="plan.featured ? 'plan-start button-primary' : 'plan-start button-outline'">
            {{ plan.action }}
          </router-link>
          <a v-else :href="plan.href" class="plan-start button-outline">{{ plan.action }}</a>
          <p v-if="plan.note" class="mt-4 text-sm text-slate-500">
            {{ plan.note }} <router-link to="/register" class="underline">Register</router-link>.
          </p>
        </li>
      </ul>
    </section>

    <section class="container mx-auto grid gap-10 px-6 pb-12 md:grid-cols-2">
      <div>
        <h2 class="mb-3 text-2xl font-bold text-slate-900">Billing</h2>
        <p class="mb-3 text-slate-700">
          Billed monthly through Stripe. Update your card, see invoices or cancel from
          <router-link to="/tenant" class="underline">/tenant</router-link>.
        </p>
        <p class="text-slate-700">
          If a payment fails or you cancel, the tenant runs through a grace period, then admin access is suspended. Your
          data is kept, and resubscribing restores access.
        </p>
      </div>
      <div>
        <h2 class="mb-3 text-2xl font-bold text-slate-900">Limits</h2>
        <p class="text-slate-700">
          One person builds and runs this platform, and there is no SLA. Read the
          <router-link to="/docs" class="underline">docs</router-link> before you depend on it.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { dollars } from '../images.js'
import { SOURCE_URL } from '../platform.js'

const plans = [
  {
    name: 'Source and docs',
    price: '$0',
    includes: 'All of the source, docs and API specs. No account needed.',
    action: 'Source on GitHub',
    href: SOURCE_URL
  },
  {
    name: 'Tenant',
    price: '$10 a month',
    includes: 'Your own users, roles, app credentials and isolated data, managed from an admin console.',
    action: 'Create a tenant',
    to: '/tenant',
    featured: true,
    note: 'Requires a free trevorism.com account, approved by hand.'
  },
  {
    name: 'Work with me',
    price: 'Quoted',
    includes: 'I build what your business needs on the platform.',
    action: 'Tell me about it',
    to: '/work-with-me'
  }
]

</script>
