<template>
  <div id="pricing">
    <HeaderBar :local="true"></HeaderBar>
    <div class="container mx-auto max-w-4xl px-6 py-10">
      <h1 class="mb-2 text-3xl font-bold">Pricing</h1>
      <p class="mb-8">Every API in the docs works inside a tenant. A tenant is the one paid plan.</p>

      <div class="mb-10 overflow-x-auto">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr>
              <th class="border-b p-3"></th>
              <th v-for="plan in plans" :key="plan.name" class="border-b p-3 text-lg">{{ plan.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.label">
              <th class="border-b p-3 align-top">{{ row.label }}</th>
              <td v-for="plan in plans" :key="plan.name" class="border-b p-3 align-top">
                <router-link v-if="row.field === 'start'" :to="plan.start" class="underline">{{ plan.start }}</router-link>
                <template v-else>{{ plan[row.field] }}</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="mb-2 text-2xl font-bold">What a tenant includes</h2>
      <ul class="mb-8 ml-6 list-disc">
        <li v-for="item in tenantIncludes" :key="item" class="mb-1">{{ item }}</li>
      </ul>

      <h2 class="mb-2 text-2xl font-bold">Billing</h2>
      <p class="mb-2">
        Billing is monthly through Stripe. From <router-link to="/tenant" class="underline">/tenant</router-link> you
        can update your card, see invoices or cancel.
      </p>
      <p class="mb-8">
        If a payment fails, the tenant keeps running until the end of a grace period, and then administrator access is
        suspended. Cancelling suspends administrator access too. In both cases your data is kept, and restarting the
        subscription restores access.
      </p>

      <h2 class="mb-2 text-2xl font-bold">Limits</h2>
      <p>
        One person builds and runs this platform, and there is no SLA. Read the
        <router-link to="/docs" class="underline">docs</router-link> before you depend on it.
      </p>
    </div>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'

const plans = [
  {
    name: 'Tenant',
    price: '$10 a month',
    includes: 'Your own users, roles, app credentials and isolated data',
    start: '/tenant'
  },
  {
    name: 'Free account',
    price: '$0',
    includes: 'A trevorism.com sign-in, approved by hand. You need one to create a tenant.',
    start: '/register'
  },
  {
    name: 'Work with me',
    price: 'Quoted',
    includes: 'I build what you need on the platform',
    start: '/work-with-me'
  }
]

const rows = [
  { label: 'Price', field: 'price' },
  { label: 'You get', field: 'includes' },
  { label: 'Start', field: 'start' }
]

const tenantIncludes = [
  'Users of your own, separate from every other tenant, with their own sign-in.',
  'Roles and permissions that you assign to your users.',
  'App credentials (a client id and secret) for server-to-server calls.',
  'Data saved through the data API, kept in a namespace no other tenant can reach.',
  'An admin console for your users and apps.'
]
</script>
