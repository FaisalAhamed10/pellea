// GitHub Pages has no single-page-app fallback. Give every known route its own copy
// of index.html, and use the same file as 404.html for anything else.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const slugs = (file) => [...readFileSync(file, 'utf8').matchAll(/^\s+(?:\{ )?slug: '([^']+)',$/gm)].map((m) => m[1])
const routes = [
  'shop', 'collections', 'science', 'about', 'journal', 'cart', 'checkout', 'account', 'help',
  ...slugs('src/data/products.ts').map((s) => `shop/${s}`),
  ...slugs('src/data/content.ts').map((s) => `journal/${s}`),
]
for (const r of routes) {
  for (const f of [`dist/${r}.html`, `dist/${r}/index.html`]) {
    mkdirSync(dirname(f), { recursive: true })
    copyFileSync('dist/index.html', f)
  }
}
copyFileSync('dist/index.html', 'dist/404.html')
writeFileSync('dist/.nojekyll', '')
console.log(routes.length, 'routes:', routes.join(' '))
