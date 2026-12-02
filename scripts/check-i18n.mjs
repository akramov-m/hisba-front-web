import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const localesDir = join(root, 'i18n', 'locales')
const BASE = 'uz'
const DYNAMIC_PREFIXES = []

function flatten(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) =>
    value && typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]],
  )
}

const placeholders = text => [...String(text).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',')

const messages = {}
for (const file of readdirSync(localesDir).filter(name => name.endsWith('.json'))) {
  messages[file.replace('.json', '')] = Object.fromEntries(flatten(JSON.parse(readFileSync(join(localesDir, file), 'utf8'))))
}

const errors = []
const warnings = []
const base = messages[BASE]
if (!base) {
  console.error(`Base language file ${BASE}.json not found`)
  process.exit(1)
}

for (const [lang, entries] of Object.entries(messages)) {
  for (const key of Object.keys(base)) {
    if (!(key in entries)) errors.push(`[${lang}] missing key: ${key}`)
  }
  for (const [key, text] of Object.entries(entries)) {
    if (!(key in base)) errors.push(`[${lang}] key is not in ${BASE}.json: ${key}`)
    if (typeof text !== 'string' || text.trim() === '') errors.push(`[${lang}] empty message: ${key}`)
    else if (text.replace(/\{'@'\}/g, '').includes('@')) errors.push(`[${lang}] unescaped @ in ${key} (write {'@'})`)
    else if (key in base && placeholders(text) !== placeholders(base[key])) {
      errors.push(`[${lang}] placeholders differ from ${BASE} in ${key}: {${placeholders(text)}} vs {${placeholders(base[key])}}`)
    }
  }
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return walk(path)
    return /\.(vue|ts)$/.test(name) ? [path] : []
  })
}

const used = new Set()
const patterns = [/\$?\bt\(\s*['"]([\w.]+)['"]/g, /\b\w*Key:\s*['"]([\w.]+)['"]/g]
for (const file of walk(join(root, 'app'))) {
  const source = readFileSync(file, 'utf8')
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      used.add(match[1])
      if (!(match[1] in base)) errors.push(`${relative(root, file)}: unknown key ${match[1]}`)
    }
  }
}

for (const key of Object.keys(base)) {
  if (!used.has(key) && !DYNAMIC_PREFIXES.some(prefix => key.startsWith(prefix))) warnings.push(`unused key: ${key}`)
}

warnings.forEach(line => console.warn(`warning: ${line}`))
errors.forEach(line => console.error(`error: ${line}`))
console.log(`${Object.keys(messages).length} languages, ${Object.keys(base).length} keys, ${used.size} used in code`)
process.exit(errors.length ? 1 : 0)
