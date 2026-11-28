<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { buildSnippet, codeLanguage, CODE_LANGUAGES, homeCodeLanguage } from '../lib/code'
import { natives, status } from '../lib/data'
import { clearFilters, namespace, query } from '../lib/filters'
import { buildSearchIndex, searchNatives } from '../lib/search'
import { snippet } from '../lib/text'

const PAGE_SIZE = 80
const route = useRoute()

watchEffect(() => {
  if (route.name !== 'home') return
  const label = CODE_LANGUAGES.find((language) => language.id === homeCodeLanguage.value)?.label
  document.title = label ? `CFX Natives · ${label}` : 'CFX Natives'
})

const visibleCount = ref(PAGE_SIZE)
const index = computed(() => buildSearchIndex(natives.value))

const namespaceOptions = computed(() => {
    const counts = new Map()
    for (const native of natives.value) {
        counts.set(native.ns, (counts.get(native.ns) || 0) + 1)
    }

    return [
        { name: 'ALL', count: natives.value.length },
        ...Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name)),
    ]
})

const results = computed(() => {
    let list = searchNatives(index.value, query.value)
    if (namespace.value !== 'ALL') list = list.filter((native) => native.ns === namespace.value)
    return list
})

const visibleNatives = computed(() => results.value.slice(0, visibleCount.value))
const remaining = computed(() => results.value.length - visibleNatives.value.length)

watch([query, namespace], () => {
    visibleCount.value = PAGE_SIZE
})

function loadMore() {
    visibleCount.value += PAGE_SIZE
}

function preview(native) {
    return snippet(native.description)
}

function rowCode(native) {
    if (!homeCodeLanguage.value) return ''
    return buildSnippet(native, homeCodeLanguage.value, { includeUsing: false }).code.replace(/\s*\n+\s*/g, ' ')
}

function showDescriptions() {
    homeCodeLanguage.value = null
}

function showLanguage(id) {
    homeCodeLanguage.value = id
    codeLanguage.value = id
}

function clear() {
    clearFilters()
}
</script>

<template>
    <div v-if="status === 'error'" class="state">
        <p>Could not load the native data.</p>
        <p class="state-hint">Run <code>npm run data</code> in the <code>web</code> folder, then reload.</p>
    </div>

    <div v-else-if="status !== 'ready'" class="state">
        <span class="pulse" aria-hidden="true"></span>
        Loading natives…
    </div>

    <div v-else class="layout">
        <aside class="sidebar" aria-label="Namespaces">
            <p class="aside-title">Namespaces</p>
            <nav class="ns-list">
                <button v-for="option in namespaceOptions" :key="option.name" type="button" class="ns-button"
                    :class="{ active: namespace === option.name }" :aria-pressed="namespace === option.name"
                    @click="namespace = option.name">
                    <span>{{ option.name === 'ALL' ? 'All' : option.name }}</span>
                    <span class="ns-count">{{ option.count.toLocaleString('en-US') }}</span>
                </button>
            </nav>
        </aside>

        <section class="results">
            <div class="results-head">
                <div>
                    <h1 class="results-title">
                        {{ namespace === 'ALL' ? 'All natives' : namespace }}
                    </h1>
                    <p class="results-sub">
                        <strong>{{ results.length.toLocaleString('en-US') }}</strong>
                        <template v-if="query"> results for “{{ query }}”</template>
                        <template v-else> natives, sorted A–Z</template>
                    </p>
                </div>
                <button v-if="query || namespace !== 'ALL'" type="button" class="text-button" @click="clear">
                    Clear
                </button>
            </div>

            <div class="list-bar">
                <span class="list-bar-label">Show</span>
                <div class="segmented" role="group" aria-label="Display natives as">
                    <button type="button" class="segment" :class="{ active: homeCodeLanguage === null }"
                        :aria-pressed="homeCodeLanguage === null" @click="showDescriptions">
                        Description
                    </button>
                    <button v-for="language in CODE_LANGUAGES" :key="language.id" type="button" class="segment"
                        :class="{ active: homeCodeLanguage === language.id }"
                        :aria-pressed="homeCodeLanguage === language.id" @click="showLanguage(language.id)">
                        {{ language.label }}
                    </button>
                </div>
            </div>

            <label class="ns-select-wrap">
                <span class="visually-hidden">Namespace</span>
                <select v-model="namespace" class="ns-select">
                    <option v-for="option in namespaceOptions" :key="option.name" :value="option.name">
                        {{ option.name === 'ALL' ? 'All namespaces' : option.name }} ({{ option.count }})
                    </option>
                </select>
            </label>

            <ol v-if="visibleNatives.length" class="native-list">
                <li v-for="native in visibleNatives" :key="`${native.ns}/${native.file}`">
                    <router-link class="native-row"
                        :to="{ name: 'native', params: { ns: native.ns, file: native.file } }">
                        <div class="row-body">
                            <div class="row-head">
                                <span class="row-name">{{ native.name }}</span>
                                <span class="row-ns">{{ native.ns }}</span>
                            </div>
                            <p v-if="homeCodeLanguage" class="row-code">{{ rowCode(native) }}</p>
                            <p v-else-if="preview(native)" class="row-desc">{{ preview(native) }}</p>
                        </div>
                        <code v-if="native.hashes[0]" class="row-hash">{{ native.hashes[0] }}</code>
                    </router-link>
                </li>
            </ol>

            <p v-else class="state">
                No natives match
                <template v-if="query"> “{{ query }}”</template>
                <template v-if="namespace !== 'ALL'"> in {{ namespace }}</template>.
                <button type="button" class="text-button" @click="clear">Reset filters</button>
            </p>

                  <button v-if="remaining > 0" type="button" class="load-more" @click="loadMore">
        Load more
        <span>({{ remaining.toLocaleString('en-US') }} remaining)</span>
      </button>
    </section>
  </div>

  <router-view v-slot="{ Component }">
    <Transition name="drawer" appear>
      <component :is="Component" v-if="Component" />
    </Transition>
  </router-view>
</template>
