// Fills the built pages in dist/ with server-rendered HTML. Runs after `vite build` and `vite build --ssr`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

const PAGES = [
  { page: 'main', file: 'dist/index.html' },
  { page: 'download', file: 'dist/download/index.html' },
  { page: 'gallery', file: 'dist/gallery/index.html' },
]

for (const { page, file } of PAGES) {
  const path = resolve(root, file)
  const html = await readFile(path, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`${file}: no empty #root to fill`)
  await writeFile(path, html.replace(marker, `<div id="root">${render(page)}</div>`))
  console.log(`prerendered ${file}`)
}

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })
