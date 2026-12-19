<template>
  <div id="splash">
    <HeaderBar :local="true"></HeaderBar>

    <section class="container mx-auto px-6 py-14">
      <h1 class="mb-4 text-4xl font-bold">Web APIs for tasks most apps need</h1>
      <p class="mb-6 max-w-2xl text-lg">
        Sign-in with roles and permissions, a separate tenant for each of your customers, and JSON storage you can
        query. Each one is a small HTTP service I run in production. One token works across all of them, and every
        service has an OpenAPI spec and its source on GitHub.
      </p>
      <div class="mb-10 flex flex-wrap items-center gap-6">
        <va-button color="primary" to="/docs/quickstart">Quickstart</va-button>
        <router-link to="/docs" class="underline">Read the docs</router-link>
        <a href="https://github.com/trevorism" class="underline">Source on GitHub</a>
      </div>
      <pre class="home-example overflow-x-auto rounded-md bg-slate-900 p-5 text-sm text-slate-100" v-pre><code>$ TOKEN=$(curl -s https://auth.trevorism.com/token \
    -H 'Content-Type: application/json' \
    -d '{"id":"you","password":"...","type":"user","tenantGuid":"your-tenant-id"}')

$ curl -s https://datastore.data.trevorism.com/object/note \
    -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' \
    -d '{"text":"hello"}'
{"id":5676458752851968,"text":"hello"}</code></pre>
    </section>

    <section class="container mx-auto px-6 pb-12">
      <h2 class="mb-4 text-2xl font-bold">What do you need to do?</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr>
              <th class="border-b p-3">Task</th>
              <th class="border-b p-3">First call</th>
              <th class="border-b p-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="doc in tasks" :key="doc.path">
              <td class="border-b p-3">{{ doc.task }}</td>
              <td class="border-b p-3"><code class="text-sm">{{ doc.firstCall }}</code></td>
              <td class="border-b p-3"><router-link :to="doc.path" class="underline">{{ doc.nav }} docs</router-link></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="bg-slate-100">
      <div class="container mx-auto px-6 py-12">
        <h2 class="mb-4 text-2xl font-bold">Check it yourself</h2>
        <ul class="grid gap-3 md:grid-cols-2">
          <li v-for="proof in proofs" :key="proof.href">
            <a :href="proof.href" class="font-bold underline">{{ proof.title }}</a>
            <span class="text-slate-600"> — {{ proof.detail }}</span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeaderBar from '@trevorism/ui-header-bar'
import { docs } from '../docs.js'

const tasks = docs.filter((doc) => doc.task)

const proofs = [
  { title: 'Health dashboard', href: 'https://health-dash.testing.trevorism.com', detail: 'live status of every service' },
  { title: 'Service registry', href: 'https://active.project.trevorism.com', detail: 'every service with a link to its source' },
  { title: 'Source on GitHub', href: 'https://github.com/trevorism', detail: 'the code behind every API' },
  { title: 'Apps', href: '/apps', detail: 'the tools I run on the same platform' }
]
</script>

<style>
.va-dropdown__content{
  z-index: 1500;
}
</style>
