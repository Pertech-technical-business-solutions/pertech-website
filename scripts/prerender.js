// Runs after `vite build`: writes a real HTML file for every page (GitHub Pages serves
// services.html at /services), plus 404.html and sitemap.xml.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render, pages, notFoundPage, pageUrl } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

function buildPage(path, { title, description }, { indexable = true } = {}) {
  const t = escape(title), d = escape(description), url = pageUrl(path)
  let html = template
  html = replaceOnce(html, /<title>.*?<\/title>/, `<title>${t}</title>`)
  html = replaceOnce(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`)
  html = replaceOnce(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`)
  html = replaceOnce(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`)
  html = replaceOnce(html, /<meta property="og:url"[^>]*>/, indexable ? `<meta property="og:url" content="${url}" />` : '')
  html = replaceOnce(html, /<link rel="canonical"[^>]*>/, indexable ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />')
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered="${path}">${render(path)}</div>`)
}

for (const [path, meta] of Object.entries(pages)) {
  writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, buildPage(path, meta.en))
}
writeFileSync('dist/404.html', buildPage('/404', notFoundPage.en, { indexable: false }))

const urls = Object.keys(pages).map(path => `  <url><loc>${pageUrl(path)}</loc></url>`).join('\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${Object.keys(pages).length} pages, 404.html and sitemap.xml`)
