<template>
  <div id="sponsor">
    <HeaderBar :local="true"></HeaderBar>
    <PageHero compact eyebrow="Sponsor" title="Sponsor Trevorism" :image="puzzle"></PageHero>
    <div class="container mx-auto max-w-2xl px-6 py-12">
      <p class="mb-6 text-lg text-slate-700">
        If Trevorism is useful to you, help fund it with a one-time payment. You'll be routed to Stripe, our payment provider.
      </p>
      <Stripe></Stripe>
    </div>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import Stripe from './Stripe.vue'
import PageHero from './PageHero.vue'
import { puzzle } from '../images.js'
</script>
