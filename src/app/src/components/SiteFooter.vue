<template>
  <footer class="site-footer mt-12 border-t">
    <div class="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm">
      <nav class="flex flex-wrap gap-x-6 gap-y-2">
        <template v-for="link in links" :key="link.text">
          <router-link v-if="link.to" :to="link.to" class="underline">{{ link.text }}</router-link>
          <a v-else :href="link.href" class="underline">{{ link.text }}</a>
        </template>
      </nav>
      <p class="text-slate-500">© Trevorism LLC</p>
    </div>
  </footer>
</template>

<script setup>
const links = [
  { to: '/docs', text: 'Docs' },
  { to: '/pricing', text: 'Pricing' },
  { to: '/apps', text: 'Apps' },
  { href: 'https://health-dash.testing.trevorism.com', text: 'Status' },
  { href: 'https://github.com/trevorism', text: 'GitHub' },
  { to: '/about', text: 'About' },
  { to: '/work-with-me', text: 'Work with me' },
  { to: '/sponsor', text: 'Sponsor' }
]
</script>
