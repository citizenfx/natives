<script setup>
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  value: { type: String, required: true },
  icon: { type: Boolean, default: false },
  label: { type: String, default: 'Copy' },
})

const copied = ref(false)
let timer

async function writeClipboard() {
  try {
    await navigator.clipboard.writeText(props.value)
    return true
  } catch {
    // Clipboard API needs a secure context; fall back for plain http/local files.
    const area = document.createElement('textarea')
    area.value = props.value
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

async function copy() {
  const ok = await writeClipboard()
  if (!ok) return

  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1400)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button"
    class="copy-button"
    :class="{ 'is-icon': icon, 'is-copied': copied }"
    :aria-label="copied ? 'Copied' : label"
    :title="copied ? 'Copied' : label"
    @click.stop="copy"
  >
    <template v-if="icon">
      <svg v-if="copied" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <svg v-else viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3" />
        <path d="M10.5 5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5H5" fill="none" stroke="currentColor" stroke-width="1.3" />
      </svg>
    </template>
    <span v-else>{{ copied ? 'Copied' : 'Copy' }}</span>
  </button>
</template>
