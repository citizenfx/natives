#!/usr/bin/env node
/**
 * Converts the native documentation markdown files in this repository into a
 * single JSON file consumed by the web app.
 *
 * Each native lives at <NAMESPACE>/<Name>.md and looks like:
 *
 *   ---
 *   ns: ENTITY
 *   aliases: ["_OLD_NAME"]
 *   ---
 *   ## DOES_ENTITY_EXIST
 *
 *   ```c
 *   // 0x7239B21A38F536BA 0x3AC90869
 *   BOOL DOES_ENTITY_EXIST(Entity entity);
 *   ```
 *
 *   Description...
 *   ## Parameters
 *   * **entity**: ...
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../..')
const outFile = path.resolve(here, '../src/data/natives.json')

const SKIP_DIRS = new Set(['.git', '.github', '.ci', 'web', 'node_modules'])
const KNOWN_SECTIONS = new Set(['parameters', 'return value', 'examples'])
const LANG_LABELS = {
  lua: 'Lua',
  js: 'JavaScript',
  javascript: 'JavaScript',
  cs: 'C#',
  csharp: 'C#',
  c: 'C',
  cpp: 'C++',
  ts: 'TypeScript',
}

const stats = {
  files: 0,
  noSignature: [],
  noHash: [],
  signatureParseFailures: [],
  undocumentedParams: [],
}

const normalizeNewlines = (text) => text.replace(/\r\n/g, '\n')

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { meta: {}, body: raw }

  const meta = {}
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (pair) meta[pair[1]] = pair[2].trim()
  }

  return { meta, body: raw.slice(match[0].length) }
}

function parseAliases(value) {
  if (!value) return []
  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed.map(String) : []
  } catch {
    return Array.from(value.matchAll(/"([^"]+)"/g), (m) => m[1])
  }
}

/** Splits the document into the title and the `## Section` blocks below it. */
function splitSections(body) {
  const sections = []
  let current = { title: '', lines: [] }

  for (const line of body.split('\n')) {
    const heading = line.match(/^##[ \t]+(.+?)[ \t]*$/)
    if (heading) {
      if (current.title || current.lines.some((l) => l.trim())) {
        sections.push({ title: current.title, content: current.lines.join('\n').trim() })
      }
      current = { title: heading[1].trim(), lines: [] }
      continue
    }
    current.lines.push(line)
  }

  if (current.title || current.lines.some((l) => l.trim())) {
    sections.push({ title: current.title, content: current.lines.join('\n').trim() })
  }

  return sections
}

/** `SetWarningMessageOptionItems` -> `SET_WARNING_MESSAGE_OPTION_ITEMS` */
function titleFromFile(file) {
  return path
    .basename(file, '.md')
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .toUpperCase()
}

/** Returns the content of the first `## name` section. */
function sectionContent(sections, name) {
  const section = sections.find((s) => s.title.toLowerCase() === name)
  return section ? section.content : ''
}

function firstSignature(description) {
  const block = description.match(/```c\n([\s\S]*?)```/)
  if (!block) return null

  const body = block[1]
  const hashes = Array.from(body.matchAll(/0x([0-9A-Fa-f]{16})/g), (m) => `0x${m[1].toUpperCase()}`)

  const declarationLines = body
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('//'))

  let declaration = ''
  for (const line of declarationLines) {
    declaration += (declaration ? ' ' : '') + line
    if (line.endsWith(';')) break
  }

  return { declaration, hashes, raw: block[0] }
}

function splitArgs(args) {
  const parts = []
  let depth = 0
  let current = ''
  for (const char of args) {
    if (char === '(') depth++
    if (char === ')') depth--
    if (char === ',' && depth === 0) {
      parts.push(current.trim())
      current = ''
      continue
    }
    current += char
  }
  if (current.trim()) parts.push(current.trim())
  return parts
}

function parseSignature(declaration) {
  if (!declaration) return null
  const cleaned = declaration
    .replace(/^cs_type\([^)]*\)\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()

  const match = cleaned.match(/^([\s\S]*?)\b([A-Za-z_][A-Za-z0-9_]*)\s*\(([\s\S]*)\)\s*;?$/)
  if (!match) return null

  const [, returnType, functionName, args] = match
  const params = splitArgs(args).map((arg, index) => {
    const withoutModifiers = arg
      .replace(/^cs_type\([^)]*\)\s*/, '')
      .replace(/\s*=\s*[\s\S]*$/, '')
      .trim()

    const named = withoutModifiers.match(/^([\s\S]*?)\b([A-Za-z_][A-Za-z0-9_]*)$/)
    if (!named || !named[1].trim()) {
      return { type: withoutModifiers, name: `param${index + 1}` }
    }
    return { type: named[1].trim(), name: named[2] }
  })

  return { returnType: returnType.trim(), functionName, params }
}

function parseDocumentedParams(text) {
  const params = []
  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim()
    if (!line) continue

    const bullet = line.match(/^[*-]\s+\*\*(.+?)\*\*\s*:?\s*(.*)$/)
    if (bullet) {
      params.push({ name: bullet[1].trim().replace(/`/g, ''), description: bullet[2].trim() })
      continue
    }

    if (params.length && !line.startsWith('#')) {
      params[params.length - 1].description = `${params[params.length - 1].description} ${line}`.trim()
    }
  }
  return params
}

function mergeParams(signatureParams, documentedParams) {
  const docs = new Map(documentedParams.map((p) => [p.name.toLowerCase(), p]))
  const missing = []

  const merged = signatureParams.map((param) => {
    const doc = docs.get(param.name.toLowerCase())
    if (!doc) missing.push(param.name)
    return {
      name: param.name,
      type: param.type,
      description: doc ? doc.description : '',
    }
  })

  // Parameters that only exist in the docs (renamed/removed in the signature).
  for (const doc of documentedParams) {
    if (!signatureParams.some((p) => p.name.toLowerCase() === doc.name.toLowerCase())) {
      merged.push({ name: doc.name, type: '', description: doc.description })
    }
  }

  return { merged, missing }
}

/** Turns the description markdown into something readable once the signature is removed. */
function cleanDescription(description) {
  const withoutSignature = description.replace(/```c\n[\s\S]*?```\n?/, '')

  const withoutMetaFences = withoutSignature.replace(/```\n([\s\S]*?)```/g, (_, code) => {
    return code
      .split('\n')
      .filter((line) => line.trim() && line.trim() !== '__')
      .join('\n')
      .trim()
  })

  return withoutMetaFences.trim()
}

function parseExamples(text) {
  const examples = []
  for (const match of text.matchAll(/```([A-Za-z0-9+#]*)[ \t]*\n([\s\S]*?)```/g)) {
    const lang = match[1].toLowerCase()
    const code = match[2].trim()
    if (!code) continue
    examples.push({
      lang: lang || 'text',
      label: LANG_LABELS[lang] || (lang ? lang.toUpperCase() : 'Code'),
      code,
    })
  }
  return examples
}

function parseNative(raw, ns, file) {
  const body = normalizeNewlines(raw)
  const { meta, body: content } = parseFrontmatter(body)
  const sections = splitSections(content)

  const descriptionSections = sections.filter((s) => !KNOWN_SECTIONS.has(s.title.toLowerCase()))
  const descriptionMarkdown = descriptionSections
    .map((s) => s.content.replace(/^##\s*$/gm, '').trim())
    .filter(Boolean)
    .join('\n')
    .trim()

  const signatureBlock = firstSignature(descriptionMarkdown)
  const parsedSignature = signatureBlock ? parseSignature(signatureBlock.declaration) : null
  if (signatureBlock && !parsedSignature) stats.signatureParseFailures.push(`${ns}/${file}`)
  if (!signatureBlock) stats.noSignature.push(`${ns}/${file}`)
  if (signatureBlock && signatureBlock.hashes.length === 0) stats.noHash.push(`${ns}/${file}`)

  const titledSection = descriptionSections.find((s) => s.title)
  const title = titledSection?.title || parsedSignature?.functionName || titleFromFile(file)

  const documentedParams = parseDocumentedParams(sectionContent(sections, 'parameters'))
  const { merged, missing } = mergeParams(parsedSignature?.params || [], documentedParams)
  if (missing.length) stats.undocumentedParams.push(`${ns}/${file}: ${missing.join(', ')}`)

  const hashes = signatureBlock?.hashes || []
  const aliases = parseAliases(meta.aliases)
  const signature = signatureBlock?.declaration || ''

  return {
    ns: meta.ns || ns,
    name: title,
    file: file.replace(/\.md$/, ''),
    hashes,
    aliases,
    signature,
    returnType: parsedSignature?.returnType || '',
    description: cleanDescription(descriptionMarkdown),
    params: merged,
    returns: sectionContent(sections, 'return value').trim(),
    examples: parseExamples(sectionContent(sections, 'examples')),
  }
}

async function collectNamespaces() {
  const entries = await fs.readdir(repoRoot, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isDirectory() && !SKIP_DIRS.has(entry.name) && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()
}

async function main() {
  const namespaces = await collectNamespaces()
  const natives = []

  for (const ns of namespaces) {
    const dir = path.join(repoRoot, ns)
    let files
    try {
      files = await fs.readdir(dir)
    } catch {
      continue
    }

    for (const file of files.filter((f) => f.endsWith('.md')).sort()) {
      const raw = await fs.readFile(path.join(dir, file), 'utf8')
      natives.push(parseNative(raw, ns, file))
      stats.files++
    }
  }

  natives.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))

  await fs.mkdir(path.dirname(outFile), { recursive: true })
  await fs.writeFile(outFile, JSON.stringify(natives))

  const size = (await fs.stat(outFile)).size
  console.log(`Parsed ${natives.length} natives from ${namespaces.length} namespaces`)
  console.log(`Wrote ${path.relative(repoRoot, outFile)} (${(size / 1024 / 1024).toFixed(2)} MB)`)

  const report = (label, list) => {
    if (!list.length) return
    console.log(`\n${label}: ${list.length}`)
    for (const item of list.slice(0, 8)) console.log(`  - ${item}`)
    if (list.length > 8) console.log(`  ... and ${list.length - 8} more`)
  }
  report('Signatures that could not be parsed', stats.signatureParseFailures)
  report('Documents without a C signature', stats.noSignature)
  report('Signatures without a hash', stats.noHash)
  report('Signature params missing a description', stats.undocumentedParams)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
