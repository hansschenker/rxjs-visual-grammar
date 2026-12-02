import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(resolve(root, path), 'utf8')
const names = ["vocabulary","combinators","syntax","semantics","expressions","algebra"]
for (const name of names) {
  assert.ok(existsSync(resolve(root, 'docs/grammar', name + '.md')), name)
  assert.ok(read('docs/.vitepress/config.mts').includes('/grammar/' + name))
}
for (const name of ['visual-vocabulary','visual-syntax','source-sink-duality','static-dynamic-combinators']) {
  const svg = read('docs/public/diagrams/' + name + '.svg').trim()
  assert.match(svg, /^<svg\b/)
  assert.match(svg, /<\/svg>$/)
}
assert.ok(read('README.md').includes('Created with the help of **ChatGPT (OpenAI GPT-6.2)**'))
assert.ok(read('docs/.vitepress/config.mts').includes("base: '/rxjs-visual-grammar/'"))
console.log('Grammar content and asset checks passed.')
