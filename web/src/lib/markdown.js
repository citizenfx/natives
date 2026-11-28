import { marked } from 'marked'

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  )

marked.setOptions({ gfm: true, breaks: true })

// Native docs occasionally contain raw HTML. Render it as text instead of
// injecting it into the page.
marked.use({
  renderer: {
    html(token) {
      const text = typeof token === 'string' ? token : token.text || ''
      return escapeHtml(text)
    },
  },
})

export function renderMarkdown(markdown) {
  if (!markdown) return ''
  return marked.parse(markdown)
}
