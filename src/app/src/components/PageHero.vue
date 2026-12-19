<template>
  <section class="page-hero relative isolate overflow-hidden bg-slate-900 text-white">
    <img
      v-if="image"
      :src="image.src"
      :srcset="image.srcset"
      sizes="100vw"
      alt=""
      fetchpriority="high"
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      :style="{ objectPosition: image.position ?? 'center' }"
    />
    <div class="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/90 via-slate-900/75 to-slate-900/40"></div>
    <div class="container mx-auto px-6" :class="compact ? 'py-10 sm:py-14' : 'py-16 sm:py-24 lg:py-28'">
      <p v-if="eyebrow" class="mb-3 text-xs font-semibold uppercase tracking-widest text-sky-300 sm:text-sm">{{ eyebrow }}</p>
      <h1 class="max-w-3xl font-bold leading-tight" :class="compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl lg:text-6xl'">
        {{ title }}
      </h1>
      <p v-if="tagline" class="mt-4 max-w-2xl text-lg text-slate-200 sm:text-xl">{{ tagline }}</p>
      <div v-if="$slots.default" class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <slot></slot>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  tagline: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  image: { type: Object, default: null },
  compact: { type: Boolean, default: false }
})
</script>
