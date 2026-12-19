<template>
  <div id="about">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero compact eyebrow="About" title="One engineer, one platform, all of it public" :image="puzzle"></PageHero>

    <div class="container mx-auto max-w-3xl px-6 py-12 text-lg text-slate-700">
      <p class="mb-5">
        I'm Trevor, a software engineer with about 20 years of experience and the founder of Trevorism LLC.
      </p>
      <p class="mb-5">
        Trevorism is the platform I build and run: microservices that bring pluggable enterprise functionality to small
        businesses and creators, live in production since 2017 with all of the source on GitHub. I treat it as a reference
        implementation. Every service starts from the same template, shares the same libraries and ships through the same
        pipeline, so anyone can read how a production system fits together.
      </p>
      <p class="mb-5">
        I work in short loops: a branch, tests, a pull request that deploys its own environment and runs acceptance tests,
        then production. The checklist I wrote in 2018,
        <router-link to="/articles/production" class="underline">Productionalized Web Service</router-link>, is still the
        list I build against.
      </p>
      <p class="mb-10">
        The <router-link to="/apps" class="underline">apps</router-link> I run on the platform show it in use. If you want
        something built on it, <router-link to="/work-with-me" class="underline">work with me</router-link>.
      </p>

      <h2 class="mb-3 text-xl font-bold text-slate-900">Elsewhere</h2>
      <ul class="ml-6 list-disc">
        <li class="mb-1">GitHub: <a href="https://github.com/trevorism" class="underline">github.com/trevorism</a></li>
        <li class="mb-1">Email: <a href="mailto:feedback@trevorism.com" class="underline">feedback@trevorism.com</a></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import PageHero from './PageHero.vue'
import { puzzle } from '../images.js'
</script>
