<template>
  <div class="docs-search mb-6" role="search">
    <label for="docs-search-input" class="sr-only">Search the docs</label>
    <input
      id="docs-search-input"
      v-model="query"
      type="search"
      placeholder="Search the docs"
      autocomplete="off"
      class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
      @input="search"
    >
    <ul v-if="results.length" class="docs-search-results mt-2 rounded-md border border-slate-200 bg-white text-sm shadow-sm">
      <li v-for="result in results" :key="result.url" class="border-b border-slate-100 last:border-b-0">
        <router-link :to="result.url" class="block px-3 py-2 hover:bg-slate-50" @click="clear">
          <span class="block font-semibold text-slate-800">{{ result.meta.title }}</span>
          <span class="block text-xs text-slate-600" v-html="result.excerpt"></span>
        </router-link>
      </li>
    </ul>
    <p v-else-if="noMatches" class="docs-search-empty mt-2 text-sm text-slate-500">No matches</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { loadPagefind } from '../search.js'

const RESULT_LIMIT = 8

const query = ref('')
const results = ref([])
const noMatches = ref(false)

function clear() {
  query.value = ''
  results.value = []
  noMatches.value = false
}

async function findPages(term) {
  const pagefind = await loadPagefind()
  const response = await pagefind.debouncedSearch(term)
  return response && Promise.all(response.results.slice(0, RESULT_LIMIT).map((result) => result.data()))
}

async function search() {
  const term = query.value.trim()
  if (!term) {
    clear()
    return
  }
  const pages = await findPages(term).catch(() => [])
  if (!pages || term !== query.value.trim()) {
    return
  }
  results.value = pages
  noMatches.value = pages.length === 0
}
</script>
