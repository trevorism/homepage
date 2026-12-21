<template>
  <div id="docs-page">
    <HeaderBar :local="true"></HeaderBar>
    <header class="docs-header bg-slate-900 text-white">
      <div class="container mx-auto px-6 py-8 sm:py-10">
        <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-300 sm:text-sm">Docs · {{ doc.section }}</p>
        <h1 class="max-w-4xl text-3xl font-bold leading-tight sm:text-4xl" data-pagefind-meta="title">{{ doc.title }}</h1>
      </div>
    </header>
    <div class="container mx-auto flex flex-col gap-6 px-6 py-8 lg:flex-row lg:gap-10 lg:py-10">
      <div class="shrink-0 lg:w-48">
        <button
          type="button"
          class="docs-menu-toggle flex w-full items-center justify-between rounded-md border border-slate-300 px-4 py-3 font-semibold text-slate-800 lg:hidden"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <span>Docs menu</span>
          <span aria-hidden="true">{{ menuOpen ? '−' : '+' }}</span>
        </button>
        <nav class="docs-nav mt-4 lg:sticky lg:top-4 lg:mt-0 lg:block" :class="menuOpen ? 'block' : 'hidden'" aria-label="Docs">
          <DocsSearch />
          <div v-for="section in docSections" :key="section.name" class="mb-6">
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{{ section.name }}</p>
            <ul>
              <li v-for="page in section.pages" :key="page.path">
                <router-link :to="page.path" class="block py-1.5 hover:underline" exact-active-class="font-bold text-sky-700">
                  {{ page.nav }}
                </router-link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <main class="min-w-0 flex-1">
        <article ref="article" class="docs-article prose prose-slate max-w-none" data-pagefind-body @click="followInternalLink">
          <component :is="doc.component" />
        </article>

        <section v-if="doc.services?.length" class="service-box mt-10 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm">
          <dl v-for="service in doc.services" :key="service.baseUrl" class="mb-2 grid gap-x-4 sm:grid-cols-[8rem_1fr]">
            <dt class="font-bold">{{ service.name }}</dt>
            <dd>
              <code>{{ service.baseUrl }}</code> ·
              <a :href="service.swagger" class="underline">Swagger</a> ·
              <a :href="service.source" class="underline">Source</a>
            </dd>
          </dl>
        </section>

        <footer class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm">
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
        <div class="sticky top-4">
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">On this page</p>
          <ul>
            <li v-for="heading in headings" :key="heading.id">
              <a :href="`#${heading.id}`" class="block py-1 hover:underline">{{ heading.text }}</a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import HeaderBar from '@trevorism/ui-header-bar'
import DocsSearch from './DocsSearch.vue'
import { docSections, neighborsOf } from '../docs.js'

const props = defineProps({
  doc: { type: Object, required: true }
})

const router = useRouter()
const article = ref(null)
const headings = ref([])
const menuOpen = ref(false)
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
watch(() => props.doc, () => {
  menuOpen.value = false
  decorateArticle()
}, { flush: 'post' })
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

.docs-article :not(pre) > code::before,
.docs-article :not(pre) > code::after {
  content: none;
}

.docs-article :not(pre) > code {
  border-radius: 0.25rem;
  background: #f1f5f9;
  padding: 0.125rem 0.375rem;
  font-weight: 500;
}

.docs-article table {
  display: block;
  overflow-x: auto;
}

.docs-article .header-anchor {
  color: inherit;
  text-decoration: none;
}
</style>
