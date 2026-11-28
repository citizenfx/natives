<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CopyButton from '../components/CopyButton.vue'
import { buildSnippet, codeLanguage, CODE_LANGUAGES, runtimeName } from '../lib/code'
import { loadNatives, natives, status } from '../lib/data'
import { renderMarkdown } from '../lib/markdown'

const route = useRoute()
const router = useRouter()
loadNatives()

const native = computed(() =>
  natives.value.find(
    (entry) => entry.ns === route.params.ns && entry.file === route.params.file,
  ),
)

const activeExample = ref(0)
const examples = computed(() => native.value?.examples ?? [])
const activeExampleData = computed(() => examples.value[activeExample.value] ?? examples.value[0])

const descriptionHtml = computed(() =>
  native.value ? renderMarkdown(native.value.description) : '',
)
const returnsHtml = computed(() => (native.value ? renderMarkdown(native.value.returns) : ''))
const snippet = computed(() =>
  native.value ? buildSnippet(native.value, codeLanguage.value) : { code: '', note: '' },
)

const displayTitle = computed(() => {
  if (!native.value) return ''
  return codeLanguage.value === 'raw' ? native.value.name : runtimeName(native.value.name)
})

const documentedName = computed(() =>
  native.value && displayTitle.value !== native.value.name ? native.value.name : '',
)

const languageLabel = computed(
  () => CODE_LANGUAGES.find((language) => language.id === codeLanguage.value)?.label ?? 'Raw',
)

const aliasNames = computed(() => {
  if (!native.value) return []
  const hashes = native.value.hashes.map((hash) => hash.toLowerCase())
  return native.value.aliases.filter(
    (alias) => !hashes.includes(alias.toLowerCase()) && !/^0x/i.test(alias),
  )
})

const docsUrl = computed(() =>
  native.value?.hashes[0]
    ? `https://docs.fivem.net/natives/?_${native.value.hashes[0]}`
    : 'https://docs.fivem.net/natives/',
)

const sourceUrl = computed(() => {
  if (!native.value) return 'https://github.com/awkglaxier/natives'
  return `https://github.com/awkglaxier/natives/blob/master/${native.value.ns}/${native.value.file}.md`
})

const closeButton = ref(null)
let scrollY = 0
let previousOverflow = ''
let previousPaddingRight = ''
let closing = false

function close() {
  if (closing) return
  closing = true
  if (window.history.state?.back) router.back()
  else router.replace({ name: 'home' })
}

function onKeydown(event) {
  if (event.key === 'Escape') close()
}

function selectLanguage(id) {
  codeLanguage.value = id
}

watch(native, () => {
  activeExample.value = 0
})

watchEffect(() => {
  document.title = native.value
    ? `${displayTitle.value} · ${languageLabel.value} · CFX Natives`
    : 'CFX Natives'
})

onMounted(() => {
  scrollY = window.scrollY
  previousOverflow = document.body.style.overflow
  previousPaddingRight = document.body.style.paddingRight

  // Keep the list behind the drawer from reflowing when the scrollbar hides.
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`

  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
  closeButton.value?.focus({ preventScroll: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = previousOverflow
  document.body.style.paddingRight = previousPaddingRight
  window.scrollTo(0, scrollY)
})
</script>

<template>
  <div class="drawer-layer">
    <div class="drawer-backdrop" aria-hidden="true" @click="close"></div>

    <aside
      class="drawer"
      role="dialog"
      aria-modal="true"
      :aria-label="native ? `${native.name} native details` : 'Native details'"
    >
      <div class="drawer-bar">
        <span v-if="native" class="ns-chip">{{ native.ns }}</span>
        <span v-else class="drawer-bar-label">{{ status === 'error' ? 'Error' : 'Native' }}</span>
        <button
          ref="closeButton"
          type="button"
          class="drawer-close"
          aria-label="Close native details"
          title="Close (Esc)"
          @click="close"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4l-8 8"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <div class="drawer-scroll">
        <div v-if="status === 'error'" class="state">
          <p>Could not load the native data.</p>
          <p class="state-hint">
            Run <code>npm run data</code> in the <code>web</code> folder, then reload.
          </p>
        </div>

        <div v-else-if="!native" class="state">
          <template v-if="status === 'ready'">
            <p>This native was not found.</p>
            <router-link class="text-link" to="/">Back to all natives</router-link>
          </template>
          <template v-else>
            <span class="pulse" aria-hidden="true"></span>
            Loading native…
          </template>
        </div>

        <article v-else class="page-narrow native-page">
          <header>
            <div class="eyebrow">
              <span class="ns-chip">{{ native.ns }}</span>
              <code v-if="documentedName" class="doc-name">{{ documentedName }}</code>
              <span v-if="aliasNames.length" class="alias">aka {{ aliasNames.join(', ') }}</span>
            </div>

            <h1 class="native-title">{{ displayTitle }}</h1>

            <div class="hash-row">
              <span v-for="hash in native.hashes" :key="hash" class="hash-chip">
                <code>{{ hash }}</code>
                <CopyButton :value="hash" icon label="Copy hash" />
              </span>
            </div>
          </header>

          <section class="doc-section">
            <h2 class="section-label">Usage</h2>
            <div class="tabs" role="tablist" aria-label="Code language">
              <button
                v-for="language in CODE_LANGUAGES"
                :key="language.id"
                type="button"
                role="tab"
                class="tab"
                :class="{ active: codeLanguage === language.id }"
                :aria-selected="codeLanguage === language.id"
                @click="selectLanguage(language.id)"
              >
                {{ language.label }}
              </button>
            </div>
            <div class="code-card">
              <CopyButton :value="snippet.code" class="code-copy" :label="`Copy ${codeLanguage} snippet`" />
              <pre class="code"><code>{{ snippet.code }}</code></pre>
            </div>
            <p class="code-note">{{ snippet.note }}</p>
          </section>

          <div v-if="descriptionHtml" class="prose" v-html="descriptionHtml"></div>

          <section v-if="native.params.length" class="doc-section">
            <h2 class="section-label">Parameters</h2>
            <dl class="params">
              <div v-for="param in native.params" :key="param.name" class="param">
                <dt>
                  <code>{{ param.name }}</code>
                  <span v-if="param.type" class="type">{{ param.type }}</span>
                </dt>
                <dd>{{ param.description || '—' }}</dd>
              </div>
            </dl>
          </section>

          <section v-if="native.returnType || native.returns" class="doc-section">
            <h2 class="section-label">Return value</h2>
            <div class="return-row">
              <span v-if="native.returnType" class="type">{{ native.returnType }}</span>
              <div v-if="returnsHtml" class="prose return-prose" v-html="returnsHtml"></div>
              <p v-else class="muted-note">No description.</p>
            </div>
          </section>

          <section v-if="examples.length" class="doc-section">
            <h2 class="section-label">Examples</h2>
            <div class="tabs" role="tablist" aria-label="Example language">
              <button
                v-for="(example, index) in examples"
                :key="`${example.lang}-${index}`"
                type="button"
                role="tab"
                class="tab"
                :class="{ active: activeExample === index }"
                :aria-selected="activeExample === index"
                @click="activeExample = index"
              >
                {{ example.label }}
              </button>
            </div>
            <div class="code-card">
              <CopyButton :value="activeExampleData.code" class="code-copy" label="Copy example" />
              <pre class="code"><code>{{ activeExampleData.code }}</code></pre>
            </div>
          </section>

          <footer class="native-foot">
            <a :href="docsUrl" target="_blank" rel="noreferrer">Open on docs.fivem.net ↗</a>
            <a :href="sourceUrl" target="_blank" rel="noreferrer">View source ↗</a>
          </footer>
        </article>
      </div>
    </aside>
  </div>
</template>
