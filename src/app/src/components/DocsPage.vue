<template>
  <div id="docs-page">
    <HeaderBar :local="true"></HeaderBar>
    <div class="container mx-auto flex flex-col gap-8 px-6 py-10 lg:flex-row">
      <nav class="docs-nav shrink-0 lg:w-48" aria-label="Docs">
        <div v-for="section in docSections" :key="section.name" class="mb-6">
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{{ section.name }}</p>
          <ul>
            <li v-for="page in section.pages" :key="page.path">
              <router-link :to="page.path" class="block py-1 hover:underline" exact-active-class="font-bold">
                {{ page.nav }}
              </router-link>
            </li>
          </ul>
        </div>
      </nav>

      <main class="min-w-0 flex-1">
        <h1 class="mb-6 text-3xl font-bold">{{ doc.title }}</h1>
        <article ref="article" class="docs-article prose prose-slate max-w-none" @click="followInternalLink">
          <component :is="doc.component" />
        </article>

        <section v-if="doc.services?.length" class="service-box mt-10 rounded-md border bg-slate-50 p-4 text-sm">
          <dl v-for="service in doc.services" :key="service.baseUrl" class="mb-2 grid gap-x-4 sm:grid-cols-[8rem_1fr]">
            <dt class="font-bold">{{ service.name }}</dt>
            <dd>
              <code>{{ service.baseUrl }}</code> ·
              <a :href="service.swagger" class="underline">Swagger</a> ·
              <a :href="service.source" class="underline">Source</a>
            </dd>
          </dl>
        </section>

        <footer class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm">
          <router-link v-if="neighbors.previous" :to="neighbors.previous.path" class="underline">
            ← {{ neighbors.previous.nav }}
          </router-link>
          <a :href="doc.editUrl" class="text-slate-500 underline">Edit this page on GitHub</a>
          <router-link v-if="neighbors.next" :to="neighbors.next.path" class="underline">
            {{ neighbors.next.nav }} →
          </router-link>
        </footer>
      </main>

      <aside v-if="headings.length" class="docs-toc hidden shrink-0 text-sm xl:block xl:w-48">
        <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">On this page</p>
        <ul>
          <li v-for="heading in headings" :key="heading.id">
            <a :href="`#${heading.id}`" class="block py-1 hover:underline">{{ heading.text }}</a>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import HeaderBar from '@trevorism/ui-header-bar'
import { docSections, neighborsOf } from '../docs.js'

const props = defineProps({
  doc: { type: Object, required: true }
})

const router = useRouter()
const article = ref(null)
const headings = ref([])
const neighbors = computed(() => neighborsOf(props.doc))

function addCopyButton(pre) {
  if (pre.querySelector('.copy-button')) {
    return
  }
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'copy-button'
  button.textContent = 'Copy'
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? '')
    button.textContent = 'Copied'
  })
  pre.appendChild(button)
}

function decorateArticle() {
  if (!article.value) {
    return
  }
  headings.value = [...article.value.querySelectorAll('h2[id]')].map((heading) => ({
    id: heading.id,
    text: heading.textContent.trim()
  }))
  article.value.querySelectorAll('pre').forEach(addCopyButton)
}

function isPlainLeftClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

function followInternalLink(event) {
  const link = event.target.closest('a')
  const href = link?.getAttribute('href')
  if (!href?.startsWith('/') || href.startsWith('//') || link.target || !isPlainLeftClick(event)) {
    return
  }
  event.preventDefault()
  router.push(href)
}

onMounted(decorateArticle)
watch(() => props.doc, decorateArticle, { flush: 'post' })
</script>

<style>
.docs-article pre {
  position: relative;
}

.docs-article .copy-button {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.25rem;
  background: #ffffff;
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  color: #334155;
}

.docs-article .header-anchor {
  color: inherit;
  text-decoration: none;
}
</style>
