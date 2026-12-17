// Runs after `vite build`: writes a real HTML file for every page in both languages (GitHub Pages
// serves services.html at /services and ar/services.html at /ar/services), plus 404.html and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render, pages, notFoundPage, pageUrl, localizedPath, companyData, websiteData } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

function buildPage(path, locale, { title, description }, { indexable = true } = {}) {
  const t = escape(title), d = escape(description), url = pageUrl(path, locale)
  // tells Google which page is the other language's version of this one
  const alternates = [['en', 'en'], ['ar', 'ar'], ['x-default', 'en']]
    .map(([lang, l]) => `\n    <link rel="alternate" hreflang="${lang}" href="${pageUrl(path, l)}" />`).join('')
  let html = template
  html = replaceOnce(html, /<title>.*?<\/title>/, `<title>${t}</title>`)
  html = replaceOnce(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`)
  html = replaceOnce(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`)
  html = replaceOnce(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`)
  html = replaceOnce(html, /<meta property="og:url"[^>]*>/, indexable ? `<meta property="og:url" content="${url}" />` : '')
  html = replaceOnce(html, /<link rel="canonical"[^>]*>/, indexable ? `<link rel="canonical" href="${url}" />${alternates}` : '<meta name="robots" content="noindex" />')
  const data = path === '/' ? [websiteData(locale), companyData(locale)] : path === '/contact-us' ? [companyData(locale)] : []
  for (const item of data) {
    const json = JSON.stringify(item).replace(/</g, '\\u003c')
    html = replaceOnce(html, /<\/head>/, `  <script type="application/ld+json">${json}</script>\n  </head>`)
  }
  if (locale === 'ar') {
    html = replaceOnce(html, /<html lang="en">/, '<html lang="ar" dir="rtl">')
    html = replaceOnce(html, /<body>/, '<body dir="rtl">')
    html = replaceOnce(html, /bootstrap\.min\.css/, 'bootstrap.rtl.min.css')
  }
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered="${localizedPath(path, locale)}">${render(path, locale)}</div>`)
}

mkdirSync('dist/ar', { recursive: true })
const urls = []
for (const [path, meta] of Object.entries(pages)) {
  for (const locale of ['en', 'ar']) {
    const address = localizedPath(path, locale)
    writeFileSync(`dist${address.endsWith('/') ? address + 'index' : address}.html`, buildPage(path, locale, meta[locale]))
    urls.push(`  <url><loc>${pageUrl(path, locale)}</loc></url>`)
  }
}
writeFileSync('dist/404.html', buildPage('/404', 'en', notFoundPage.en, { indexable: false }))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${urls.length} pages, 404.html and sitemap.xml`)
