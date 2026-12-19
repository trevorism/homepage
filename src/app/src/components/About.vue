<template>
  <div id="about">
    <HeaderBar :local="true"></HeaderBar>
    <div class="container mx-auto max-w-3xl px-6 py-10">
      <h1 class="mb-6 text-3xl font-bold">About</h1>
      <p class="mb-4">
        I'm Trevor, a software engineer with about 20 years of experience and the founder of Trevorism LLC. I built and
        run the Trevorism platform: small HTTP services for sign-in, tenants, data and the other pieces most applications
        need. They run in production, and their source is on GitHub.
      </p>
      <p class="mb-8">
        The tools I run on the platform are on the <router-link to="/apps" class="underline">apps</router-link> page. If
        you want something built on it, <router-link to="/work-with-me" class="underline">work with me</router-link>.
      </p>
      <h2 class="mb-2 text-xl font-bold">Elsewhere</h2>
      <ul class="ml-6 list-disc">
        <li class="mb-1">GitHub: <a href="https://github.com/trevorism" class="underline">github.com/trevorism</a></li>
        <li class="mb-1">Email: <a href="mailto:feedback@trevorism.com" class="underline">feedback@trevorism.com</a></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
</script>
