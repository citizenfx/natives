import { ref } from 'vue'

export const codeLanguage = ref('raw')

/** `null` shows descriptions in the list, otherwise the code language. */
export const homeCodeLanguage = ref(null)

export const CODE_LANGUAGES = [
  { id: 'raw', label: 'Raw' },
  { id: 'lua', label: 'Lua' },
  { id: 'cs', label: 'C#' },
  { id: 'js', label: 'JS' },
]

// Words that would break a generated call if used as a plain identifier.
const RESERVED = new Set([
  'and', 'as', 'base', 'bool', 'break', 'case', 'catch', 'class', 'const',
  'continue', 'default', 'delegate', 'do', 'double', 'else', 'elseif', 'end',
  'enum', 'event', 'export', 'false', 'finally', 'float', 'for', 'foreach',
  'function', 'goto', 'if', 'import', 'in', 'int', 'interface', 'is', 'lock',
  'long', 'new', 'nil', 'not', 'null', 'object', 'operator', 'or', 'out',
  'override', 'params', 'private', 'protected', 'public', 'readonly', 'ref',
  'repeat', 'return', 'static', 'string', 'struct', 'switch', 'then', 'this',
  'throw', 'true', 'try', 'typeof', 'until', 'var', 'virtual', 'void',
  'volatile', 'while', 'yield',
])

const HASH_ONLY = /^_0x[0-9a-f]{16}$/i

/**
 * Converts a documented native name to the identifier used by the Lua, JS and
 * C# runtimes: leading underscores are dropped, `_` before a letter collapses
 * into a capital, and hash-only natives become `N_0x...`.
 */
export function runtimeName(name) {
  return name
    .toLowerCase()
    .replace(/0x/g, 'n_0x')
    .replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
    .replace(/^[a-z]/, (letter) => letter.toUpperCase())
}

function argumentName(name) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) return 'arg'
  if (RESERVED.has(name)) return `${name}Arg`
  return name
}

export function buildSnippet(native, language, { includeUsing = true } = {}) {
  if (language === 'raw') {
    return { code: native.signature, note: 'The C declaration as documented.' }
  }

  const name = runtimeName(native.name)
  const args = native.params.map((param) => argumentName(param.name)).join(', ')
  const call = `${name}(${args})`
  const returnsValue = native.returnType && native.returnType !== 'void'

  let code
  if (language === 'lua') {
    code = returnsValue ? `local result = ${call}` : call
  } else if (language === 'js') {
    code = returnsValue ? `const result = ${call};` : `${call};`
  } else {
    const body = returnsValue ? `var result = ${call};` : `${call};`
    code = includeUsing ? `using static CitizenFX.Core.Native.API;\n\n${body}` : body
  }

  const notes = ['Generated from the signature — replace the arguments with your values.']
  if (HASH_ONLY.test(native.name)) {
    notes.push('This native has no friendly name, so the identifier is generated from its hash.')
  }

  return { code, note: notes.join(' ') }
}
