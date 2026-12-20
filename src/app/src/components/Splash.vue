<template>
  <div id="splash">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero
      eyebrow="Trevorism"
      title="The foundation for every app"
      tagline="A pluggable microservice platform that brings enterprise functionality to small businesses and creators. In production since 2017 and open source."
      :image="glassBuilding"
    >
      <router-link to="/docs" class="hero-primary button-primary">Explore the docs</router-link>
      <a :href="SOURCE_URL" class="button-secondary">Source on GitHub</a>
    </PageHero>

    <section class="services container mx-auto px-6 py-14 sm:py-20">
      <p class="section-eyebrow">The platform</p>
      <h2 class="section-title mb-3">A microservice architecture</h2>
      <p class="mb-10 max-w-2xl text-lg text-slate-600">
        Each capability is an independent service behind a REST interface, secured by a JWT. These services are the
        default implementations; build your own against the same interface and it plugs straight in.
      </p>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="service in services" :key="service.name">
          <router-link :to="service.to" class="service block h-full rounded-lg border border-slate-200 p-5 shadow-sm transition hover:border-sky-400 hover:shadow">
            <h3 class="mb-1 text-lg font-bold text-slate-900">{{ service.name }}</h3>
            <p class="text-slate-600">{{ service.summary }}</p>
          </router-link>
        </li>
      </ul>
    </section>

    <section class="built relative isolate overflow-hidden bg-slate-950 text-white">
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
        <h2 class="mb-4 max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">How it’s built</h2>
        <p class="mb-6 max-w-2xl text-lg text-slate-300">
          A new service is created and continuously deployed at the press of a button, so ideas reach production fast.
          Bring your own stack, or start from the defaults below.
        </p>
        <p class="mb-8 text-sm text-slate-400">{{ stack.join(' · ') }}</p>
        <router-link to="/docs/architecture" class="font-semibold text-sky-300 hover:underline">Read the architecture →</router-link>
      </div>
    </section>

    <section class="paths container mx-auto px-6 py-14 sm:py-20">
      <ul class="grid gap-6 md:grid-cols-3">
        <li v-for="path in paths" :key="path.name" class="path flex flex-col rounded-lg border border-slate-200 p-6">
          <h2 class="mb-2 text-xl font-bold text-slate-900">{{ path.name }}</h2>
          <p class="mb-6 flex-1 text-slate-600">{{ path.summary }}</p>
          <router-link :to="path.to" class="button-outline">{{ path.action }}</router-link>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { glassBuilding, puzzle } from '../images.js'
import { paths, services, stack, SOURCE_URL } from '../platform.js'
</script>

<style>
.va-dropdown__content{
  z-index: 1500;
}
</style>
