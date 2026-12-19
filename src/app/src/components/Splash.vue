<template>
  <div id="splash">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      eyebrow="A live reference implementation"
      title="The foundation every app needs"
      tagline="Trevorism is a platform of microservices that brings pluggable enterprise functionality to small businesses and creators. It has run live in production since 2017, every service publishes an OpenAPI spec, and all of the source is on GitHub. Read how it’s built, or call it from your own app."
      :image="glassBuilding"
    >
      <router-link to="/docs" class="hero-primary button-primary">Explore the docs</router-link>
      <a :href="SOURCE_URL" class="button-secondary">Source on GitHub</a>
    </PageHero>

    <section class="stack border-b border-slate-200 bg-slate-50">
      <div class="container mx-auto flex flex-wrap items-center gap-x-5 gap-y-2 px-6 py-4 text-sm text-slate-600">
        <span class="font-semibold text-slate-800">Built with</span>
        <span v-for="tool in stack" :key="tool">{{ tool }}</span>
      </div>
    </section>

    <section class="layers container mx-auto px-6 py-14 sm:py-20">
      <p class="section-eyebrow">The platform</p>
      <h2 class="section-title mb-3">A microservice architecture</h2>
      <p class="mb-10 max-w-2xl text-lg text-slate-600">
        Each capability is its own service, with its own repository, tests and deployment. Plug in the ones you need and leave the rest. Services trust a signed JWT from auth, so a caller’s role, permissions and tenant travel with every request.
      </p>
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="layer in layers" :key="layer.name" class="layer flex flex-col rounded-lg border border-slate-200 p-6 shadow-sm">
          <h3 class="mb-2 text-xl font-bold text-slate-900">{{ layer.name }}</h3>
          <p class="mb-4 flex-1 text-slate-600">{{ layer.summary }}</p>
          <ul class="flex flex-wrap gap-2 text-sm">
            <li v-for="service in layer.services" :key="service.name">
              <a :href="service.href" class="inline-block rounded bg-slate-100 px-2 py-1 font-mono text-slate-700 hover:bg-slate-200">
                {{ service.name }}
              </a>
            </li>
          </ul>
          <router-link v-if="layer.docs" :to="layer.docs" class="mt-4 font-semibold text-sky-700 hover:underline">
            Read the {{ layer.name.toLowerCase() }} docs →
          </router-link>
        </li>
      </ul>
    </section>

    <section class="request-flow bg-slate-50">
      <div class="container mx-auto px-6 py-14 sm:py-20">
        <p class="section-eyebrow">How it fits together</p>
        <h2 class="section-title mb-10">One request, end to end</h2>
        <ol class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <li v-for="(step, index) in requestSteps" :key="step.title" class="step relative rounded-lg bg-white p-6 shadow-sm">
            <span class="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 font-bold text-white">{{ index + 1 }}</span>
            <h3 class="mb-2 text-lg font-bold text-slate-900">{{ step.title }}</h3>
            <code class="mb-3 block break-all rounded bg-slate-900 px-3 py-2 text-xs text-sky-200">{{ step.request }}</code>
            <p class="text-slate-600">{{ step.detail }}</p>
          </li>
        </ol>
        <router-link to="/docs/quickstart" class="mt-8 inline-block font-semibold text-sky-700 hover:underline">
          Make these calls yourself in the quickstart →
        </router-link>
      </div>
    </section>

    <section class="practices relative isolate overflow-hidden bg-slate-950 text-white">
      <img
        :src="puzzle.src"
        :srcset="puzzle.srcset"
        sizes="100vw"
        alt=""
        loading="lazy"
        class="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
      />
      <div class="absolute inset-0 -z-10 bg-linear-to-b from-slate-950/80 to-slate-950/95"></div>
      <div class="container mx-auto px-6 py-14 sm:py-20">
        <p class="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-300">How it’s built</p>
        <h2 class="mb-3 text-2xl font-bold leading-tight sm:text-3xl">Every piece is shaped the same way</h2>
        <p class="mb-10 max-w-2xl text-lg text-slate-300">
          Every service follows the same practices, and they’re the part most worth copying into your own systems.
        </p>
        <ul class="grid gap-8 md:grid-cols-2">
          <li v-for="practice in practices" :key="practice.title" class="practice border-l-2 border-sky-400 pl-5">
            <h3 class="mb-2 text-lg font-bold">{{ practice.title }}</h3>
            <p class="mb-3 text-slate-300">{{ practice.detail }}</p>
            <p class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a v-for="source in practice.sources" :key="source.name" :href="source.href" class="font-mono text-sky-300 hover:underline">
                {{ source.name }}
              </a>
            </p>
          </li>
        </ul>
        <router-link to="/docs/architecture" class="mt-10 inline-block font-semibold text-sky-300 hover:underline">
          Read the architecture →
        </router-link>
      </div>
    </section>

    <section class="paths container mx-auto px-6 py-14 sm:py-20">
      <h2 class="section-title mb-10">Two ways to use it</h2>
      <div class="grid gap-6 md:grid-cols-2">
        <div class="path rounded-lg border border-slate-200 p-6 sm:p-8">
          <p class="section-eyebrow">Study it</p>
          <h3 class="mb-3 text-xl font-bold text-slate-900">Read a platform that’s actually running</h3>
          <p class="mb-6 text-slate-600">
            Every service, library and pipeline is on GitHub. Follow a request from the sign-in page to the database, and
            take whatever is useful for your own systems.
          </p>
          <div class="flex flex-col gap-3 sm:flex-row">
            <router-link to="/docs/architecture" class="button-outline">Architecture</router-link>
            <a :href="REGISTRY_URL" class="button-outline">Service registry</a>
          </div>
        </div>
        <div class="path rounded-lg border border-slate-200 p-6 sm:p-8">
          <p class="section-eyebrow">Build on it</p>
          <h3 class="mb-3 text-xl font-bold text-slate-900">Give your app its own tenant</h3>
          <p class="mb-6 text-slate-600">
            A tenant gives your app its own users, roles, server credentials and isolated data on the live platform, for
            $10 a month.
          </p>
          <div class="flex flex-col gap-3 sm:flex-row">
            <router-link to="/docs/quickstart" class="button-outline">Quickstart</router-link>
            <router-link to="/pricing" class="button-outline">Pricing</router-link>
          </div>
        </div>
      </div>
      <p class="mt-8 text-slate-600">
        Want something built on it instead? <router-link to="/work-with-me" class="font-semibold text-sky-700 hover:underline">Work with me</router-link>.
      </p>
    </section>

    <section class="writing border-t border-slate-200 bg-slate-50">
      <div class="container mx-auto px-6 py-14 sm:py-20">
        <p class="section-eyebrow">Writing</p>
        <h2 class="section-title mb-8">Notes on building software</h2>
        <ul class="grid gap-6 sm:grid-cols-2">
          <li v-for="article in articles" :key="article.path">
            <router-link :to="article.path" class="text-lg font-bold text-slate-900 hover:underline">{{ article.title }}</router-link>
            <p class="mt-1 text-slate-600">{{ article.description }}</p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { glassBuilding, puzzle } from '../images.js'
import { layers, practices, requestSteps, stack, REGISTRY_URL, SOURCE_URL } from '../platform.js'
import { articles } from '../articles.js'
</script>

<style>
.va-dropdown__content{
  z-index: 1500;
}
</style>
