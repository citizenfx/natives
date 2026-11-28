import { ref } from 'vue'

/** Search and namespace filters live outside the views so they survive navigation. */
export const query = ref('')
export const namespace = ref('ALL')

export function clearFilters() {
  query.value = ''
  namespace.value = 'ALL'
}
