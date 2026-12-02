import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const root = fileURLToPath(new URL('../', import.meta.url))
const dist = resolve(root, 'docs/.vitepress/dist')
for (const name of ['index','specification','contributors', ...["grammar/vocabulary","grammar/combinators","grammar/syntax","grammar/semantics","grammar/expressions","grammar/algebra"]]) {
  assert.ok(existsSync(resolve(dist, name + '.html')), name)
}
for (const name of ['visual-vocabulary','visual-syntax','source-sink-duality','static-dynamic-combinators']) {
  const file = 'diagrams/' + name + '.svg'
  assert.equal(readFileSync(resolve(dist,file),'utf8'),readFileSync(resolve(root,'docs/public',file),'utf8'))
}
for (const [page, image] of [['index','source-sink-duality'],['grammar/vocabulary','visual-vocabulary'],['grammar/combinators','static-dynamic-combinators'],['grammar/syntax','visual-syntax'],['grammar/semantics','source-sink-duality']]) {
  const html = readFileSync(resolve(dist,page+'.html'),'utf8')
  assert.ok(html.includes('/rxjs-visual-grammar/diagrams/'+image+'.svg'), 'Incorrect base on '+page)
}
console.log('Built pages and project-relative SVG URLs verified.')
