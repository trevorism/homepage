<template>
  <div id="notfound">
    <HeaderBar :local="true"></HeaderBar>
    <div class="container mx-auto px-6 py-16 sm:py-24">
      <h1 class="mb-2 text-4xl font-bold text-slate-900">Not Found</h1>
      <p class="mb-4 text-lg text-slate-600">404 -- Page not found</p>
      <p class="text-lg text-slate-700">
        Try the <router-link to="/docs" class="font-semibold text-sky-700 underline">docs</router-link> or the
        <router-link to="/" class="font-semibold text-sky-700 underline">home page</router-link>.
      </p>
    </div>
  </div>
</template>

<script>
import HeaderBar from '@trevorism/ui-header-bar'

export default {
  name: 'NotFound',
  components: { HeaderBar }
}
</script>
