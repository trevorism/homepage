<template>
  <div id="splash">
    <HeaderBar :local="true"></HeaderBar>

    <section class="glassBackground">
      <div class="container mx-auto px-6 py-16">
        <div class="max-w-2xl rounded-md bg-white/90 p-8 shadow">
          <h1 class="text-4xl font-bold mb-4">Custom software your company owns</h1>
          <p class="text-lg mb-6">
            Most business software needs the same foundation: sign-in, payments, email, data and AI. Ours is already built
            and running in production, so you pay only for what's unique to your business. The finished software is yours:
            your data, your code, no lock-in.
          </p>
          <div class="flex flex-wrap items-center gap-6">
            <va-button color="success" to="/assessment">Get a free assessment</va-button>
            <a href="#already-built" class="underline">See what's already built ↓</a>
          </div>
        </div>
      </div>
    </section>

    <section id="already-built" class="container mx-auto px-6 py-12">
      <h2 class="text-2xl font-bold mb-2">Already built, so you don't pay for it</h2>
      <p class="mb-6">Your project starts with these in place and tested.</p>
      <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="capability in capabilities" :key="capability.title" class="rounded-md border p-6">
          <h3 class="text-lg font-bold mb-2">{{ capability.title }}</h3>
          <p>{{ capability.detail }}</p>
          <router-link v-if="capability.link" :to="capability.link.to" class="underline">{{ capability.link.text }}</router-link>
        </li>
      </ul>
    </section>

    <section class="bg-slate-100">
      <div class="container mx-auto px-6 py-12">
        <h2 class="text-2xl font-bold mb-6">How a project works</h2>
        <ol class="grid gap-6 md:grid-cols-3">
          <li v-for="(step, index) in steps" :key="step.title">
            <p class="text-sm font-bold text-slate-500 mb-2">Step {{ index + 1 }}</p>
            <h3 class="text-lg font-bold mb-2">{{ step.title }}</h3>
            <p>{{ step.detail }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="container mx-auto px-6 py-12">
      <h2 class="text-2xl font-bold mb-6">Less risk than starting from scratch</h2>
      <ul class="grid gap-6 md:grid-cols-2">
        <li v-for="reason in reasons" :key="reason.title">
          <h3 class="text-lg font-bold mb-1">{{ reason.title }}</h3>
          <p>{{ reason.detail }}</p>
          <router-link v-if="reason.link" :to="reason.link.to" class="underline">{{ reason.link.text }}</router-link>
        </li>
      </ul>
    </section>

    <section class="bg-slate-100">
      <div class="container mx-auto px-6 py-12 text-center">
        <h2 class="text-2xl font-bold mb-4">Have a project in mind?</h2>
        <p class="mb-6">Tell us what the software should do and we'll reply with a written plan, free.</p>
        <va-button color="success" to="/assessment">Get a free assessment</va-button>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar';

const capabilities = [
  {
    title: 'Sign-in and accounts',
    detail: 'User accounts, password resets, roles and permissions, and separate workspaces for each customer or team.'
  },
  {
    title: 'Payments',
    detail: 'Card payments and checkout through Stripe.'
  },
  {
    title: 'Email and alerts',
    detail: 'Notifications to your customers, and alerts to you when a number crosses a line.'
  },
  {
    title: 'Scheduled work',
    detail: 'Jobs that run on their own, like nightly reports, reminders and cleanups.'
  },
  {
    title: 'Data and files',
    detail: 'Storage for records and files, reporting, and a full export whenever you ask.'
  },
  {
    title: 'AI built in',
    detail: 'Models that draft, summarize and sort, and a connection so your AI assistant can work with your software.',
    link: { to: '/ai', text: 'How AI fits in' }
  }
]

const steps = [
  {
    title: 'Tell us what you need',
    detail: 'Describe the software and the problem it solves. You get a written plan back, free, then a fixed quote.'
  },
  {
    title: 'We build what is unique',
    detail: 'The foundation is done, so the time and budget go into the features only your business needs. Hosted by us, or in your own cloud account.'
  },
  {
    title: 'You own it',
    detail: 'The software and data are yours. Run it yourself, or keep us on to support and extend it.'
  }
]

const reasons = [
  {
    title: 'Proven in production',
    detail: 'The platform already runs about 40 services, with automated tests on every change and health monitoring around the clock.',
    link: { to: '/apps', text: 'See apps running on it' }
  },
  {
    title: 'Launch sooner',
    detail: 'The groundwork every project needs is finished before yours starts.'
  },
  {
    title: 'Gets better over time',
    detail: 'As the platform gains new capabilities, your software can use them.'
  },
  {
    title: 'No lock-in',
    detail: 'Open source code, data that belongs to you, and the option to run it in your own cloud account.',
    link: { to: '/no-lock-in', text: 'No lock-in' }
  }
]
</script>

<style>
.va-dropdown__content{
  z-index: 1500;
}
</style>

<style scoped>
  .glassBackground {
    background-color: #D9E7F2;
    background-image: url("../assets/glassbuildingmed.jpg");
    background-repeat: no-repeat;
    background-position: right;
    background-size: cover;
  }
</style>
