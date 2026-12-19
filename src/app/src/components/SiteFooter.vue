<template>
  <footer class="site-footer mt-16 bg-slate-900 text-slate-300">
    <div class="container mx-auto grid grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
      <div class="col-span-2 sm:col-span-1">
        <p class="text-lg font-bold text-white">Trevorism</p>
        <p class="mt-2 text-sm">A reference microservice platform, live in production since 2017, with its source on GitHub.</p>
      </div>
      <nav v-for="column in columns" :key="column.name" :aria-label="column.name">
        <p class="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">{{ column.name }}</p>
        <ul class="space-y-2 text-sm">
          <li v-for="link in column.links" :key="link.text">
            <router-link v-if="link.to" :to="link.to" class="hover:text-white hover:underline">{{ link.text }}</router-link>
            <a v-else :href="link.href" class="hover:text-white hover:underline">{{ link.text }}</a>
          </li>
        </ul>
      </nav>
    </div>
    <div class="border-t border-slate-800">
      <p class="container mx-auto px-6 py-4 text-sm text-slate-500">© Trevorism LLC</p>
    </div>
  </footer>
</template>

<script setup>
import { REGISTRY_URL, SOURCE_URL, STATUS_URL } from '../platform.js'

const columns = [
  {
    name: 'Platform',
    links: [
      { to: '/docs', text: 'Docs' },
      { to: '/docs/architecture', text: 'Architecture' },
      { to: '/pricing', text: 'Pricing' },
      { to: '/apps', text: 'Apps' }
    ]
  },
  {
    name: 'Check it',
    links: [
      { href: STATUS_URL, text: 'Status' },
      { href: REGISTRY_URL, text: 'Service registry' },
      { href: SOURCE_URL, text: 'GitHub' }
    ]
  },
  {
    name: 'Trevorism',
    links: [
      { to: '/about', text: 'About' },
      { to: '/work-with-me', text: 'Work with me' },
      { to: '/sponsor', text: 'Sponsor' }
    ]
  }
]
</script>
