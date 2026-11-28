<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loadNatives, natives, status } from './lib/data'
import { query } from './lib/filters'

const route = useRoute()
const router = useRouter()
const searchInput = ref(null)

onMounted(() => {
  loadNatives()
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})

function onKeydown(event) {
  if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
  if (route.name === 'native') return

  const target = event.target
  const tag = target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return

  event.preventDefault()
  searchInput.value?.focus()
}

function onEscape() {
  if (query.value) {
    query.value = ''
    return
  }
  searchInput.value?.blur()
}

// Typing while viewing a native takes you back to the filtered list.
watch(query, (value) => {
  if (value.trim() && route.name !== 'home') {
    router.push({ name: 'home' })
  }
})

const countLabel = computed(() => {
  if (status.value === 'ready') return `${natives.value.length.toLocaleString('en-US')} natives`
  if (status.value === 'error') return 'Data unavailable'
  return 'Loading natives…'
})
</script>

<template>
  <div class="app">
    <header class="site-header">
      <div class="header-inner">
        <router-link to="/" class="brand">
          <span class="brand-name">cfx natives</span>
          <span class="brand-tag">GTA V</span>
        </router-link>

        <div class="search" role="search">
          <svg class="search-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.4" />
            <path d="M10.4 10.4 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          </svg>
          <input
            ref="searchInput"
            v-model="query"
            type="search"
            class="search-input"
            placeholder="Search native, hash, or description…"
            aria-label="Search natives"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            @keydown.esc.prevent="onEscape"
          />
          <kbd v-if="!query" class="search-kbd" aria-hidden="true">/</kbd>
        </div>

        <span class="header-count">{{ countLabel }}</span>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <span>GTA V native documentation, browsable offline.</span>
        <a href="https://github.com/awkglaxier/natives" target="_blank" rel="noreferrer">Source ↗</a>
      </div>
    </footer>
  </div>
</template>
