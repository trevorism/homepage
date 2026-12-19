<template>
  <div id="pricing">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      compact
      eyebrow="Pricing"
      title="Read it for free. Build on it for $10 a month."
      tagline="The source, the docs and every OpenAPI spec are public. A tenant gives your app its own space on the live platform."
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
        <h2 class="mb-3 text-2xl font-bold text-slate-900">What a tenant includes</h2>
        <ul class="ml-6 list-disc text-slate-700">
          <li v-for="item in tenantIncludes" :key="item" class="mb-2">{{ item }}</li>
        </ul>
      </div>
      <div>
        <h2 class="mb-3 text-2xl font-bold text-slate-900">Billing</h2>
        <p class="mb-3 text-slate-700">
          Billing is monthly through Stripe. From <router-link to="/tenant" class="underline">/tenant</router-link> you
          can update your card, see invoices or cancel.
        </p>
        <p class="mb-8 text-slate-700">
          If a payment fails or you cancel, the tenant keeps running for a grace period, and then administrator access is
          suspended. Your data is kept, and restarting the subscription restores access.
        </p>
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
    includes: 'Every service, library and pipeline on GitHub, the docs on this site, and each service’s OpenAPI spec. No account needed.',
    action: 'Source on GitHub',
    href: SOURCE_URL
  },
  {
    name: 'Tenant',
    price: '$10 a month',
    includes: 'Your own users, roles, app credentials and isolated data on the live platform, with an admin console.',
    action: 'Create a tenant',
    to: '/tenant',
    featured: true,
    note: 'Creating one needs a free trevorism.com account, which I approve by hand.'
  },
  {
    name: 'Work with me',
    price: 'Quoted',
    includes: 'I build what you need on the platform, and you get the software.',
    action: 'Tell me about it',
    to: '/work-with-me'
  }
]

const tenantIncludes = [
  'Users of your own, separate from every other tenant, with their own sign-in.',
  'Roles and permissions that you assign to your users.',
  'App credentials (a client id and secret) for server-to-server calls.',
  'Data saved through the data API, kept in a namespace no other tenant can reach.',
  'An admin console for your users and apps.'
]
</script>
