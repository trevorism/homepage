<template>
  <div id="apps">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      compact
      eyebrow="Apps"
      title="Built on the platform"
      tagline="Apps I run on the same platform as everything in the docs, and the dashboards that watch the platform itself."
      :image="glassBuilding"
    ></PageHero>

    <section v-for="group in groups" :key="group.name" class="app-group container mx-auto px-6 pt-12">
      <h2 class="section-title mb-6">{{ group.name }}</h2>
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="app in group.apps" :key="app.href" class="app flex flex-col rounded-lg border border-slate-200 p-6 shadow-sm">
          <a :href="app.href" class="mb-2 text-lg font-bold text-slate-900 hover:underline">{{ app.name }}</a>
          <p class="flex-1 text-slate-600">{{ app.detail }}</p>
          <a v-if="app.source" :href="app.source" class="mt-4 text-sm font-semibold text-sky-700 hover:underline">Source on GitHub</a>
        </li>
      </ul>
    </section>

    <p class="container mx-auto px-6 pt-10 text-slate-600">
      Want something like this built?
      <router-link to="/work-with-me" class="font-semibold text-sky-700 hover:underline">Work with me</router-link>.
    </p>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { glassBuilding } from '../images.js'

const source = (repo) => `https://github.com/trevorism/${repo}`

const groups = [
  {
    name: 'Apps',
    apps: [
      { name: 'Goals', href: 'https://goals.action.trevorism.com', detail: 'Track long-term goals with metrics and progress.', source: source('goals') },
      { name: 'Timeline Generator', href: 'https://timeline.draw.trevorism.com', detail: 'Draw a downloadable, color-coded timeline at an exact scale.', source: source('timeline') },
      { name: 'Ask a Question', href: 'https://prompt.action.trevorism.com', detail: 'Ask questions of other Trevorism users and get answers.', source: source('prompt') },
      { name: 'Memowand', href: 'https://memowand.com', detail: 'Private image sharing for small groups.', source: source('memo') },
      { name: 'Crypto Payments', href: 'https://billing.trade.trevorism.com', detail: 'Send or receive cryptocurrency payments.', source: source('billing') },
      { name: 'Crypto Charts', href: 'https://candlebot.trade.trevorism.com', detail: 'Charts of cryptocurrency prices.' }
    ]
  },
  {
    name: 'Watching the platform',
    apps: [
      { name: 'Service Registry', href: 'https://active.project.trevorism.com', detail: 'Every service and library on the platform, with links to its source.', source: source('active') },
      { name: 'Health Dashboard', href: 'https://health-dash.testing.trevorism.com', detail: 'The health and monitoring status of each service.', source: source('health-dash') },
      { name: 'Changelog', href: 'https://changelog.project.trevorism.com', detail: 'Key changes to the platform over time.', source: source('changelog') }
    ]
  }
]
</script>
