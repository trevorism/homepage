<template>
  <div id="about">
    <HeaderBar :local="true"></HeaderBar>

    <PageHero compact title="About Trevorism" :image="puzzle"></PageHero>

    <div class="container mx-auto max-w-3xl px-6 py-12 text-lg text-slate-700">
      <p class="mb-5">
        Trevorism LLC builds and operates Trevorism, a microservice platform in production since 2017. It brings
        enterprise functionality to small businesses and creators, and its source is on GitHub, so it doubles as a
        reference implementation of a production system.
      </p>
      <p class="mb-5">
        Every change follows the same short loop: branch, test, deploy the pull request to its own environment, run the
        acceptance tests, ship. Each service is held to the
        <router-link to="/articles/production" class="underline">Productionalized Web Service</router-link> checklist.
      </p>
      <p class="mb-10">
        See it in use in the <router-link to="/apps" class="underline">apps</router-link>, or
        <router-link to="/work-with-us" class="underline">work with us</router-link> to build something on it.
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
