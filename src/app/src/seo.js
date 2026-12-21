export const SITE_NAME = 'Trevorism'
export const SITE_ORIGIN = 'https://www.trevorism.com'
export const SHARE_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630 }

const PUBLISHER = {
  '@type': 'Organization',
  name: 'Trevorism LLC',
  url: `${SITE_ORIGIN}/`,
  sameAs: ['https://github.com/trevorism']
}

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

export function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (character) => HTML_ESCAPES[character])
}

export function pageUrl(path) {
  return `${SITE_ORIGIN}${path}`
}

export function pageFile(path) {
  return path === '/' ? 'index.html' : `${path.slice(1)}.html`
}

export function headTags(route) {
  const title = escapeHtml(route.meta.title)
  const description = escapeHtml(route.meta.description)
  const url = pageUrl(route.path)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${pageUrl(SHARE_IMAGE.path)}">`,
    `<meta property="og:image:width" content="${SHARE_IMAGE.width}">`,
    `<meta property="og:image:height" content="${SHARE_IMAGE.height}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...markdownAlternate(route),
    ...structuredDataScript(route)
  ].join('\n    ')
}

function markdownAlternate(route) {
  const markdownPath = route.meta.markdownPath
  return markdownPath ? [`<link rel="alternate" type="text/markdown" href="${pageUrl(markdownPath)}">`] : []
}

function structuredDataScript(route) {
  const data = structuredData(route)
  return data ? [`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`] : []
}

function articleData(route) {
  return {
    '@type': route.meta.schemaType,
    headline: route.meta.headline,
    description: route.meta.description,
    url: pageUrl(route.path),
    ...(route.meta.updated && { dateModified: route.meta.updated }),
    author: PUBLISHER,
    publisher: PUBLISHER
  }
}

function docsBreadcrumbs(route) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Docs', item: pageUrl('/docs') },
      { '@type': 'ListItem', position: 2, name: route.meta.headline, item: pageUrl(route.path) }
    ]
  }
}

export function structuredData(route) {
  if (route.path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [{ '@type': 'WebSite', name: SITE_NAME, url: pageUrl('/'), publisher: PUBLISHER }, PUBLISHER]
    }
  }
  if (!route.meta.schemaType) {
    return null
  }
  const graph = route.path.startsWith('/docs/') ? [articleData(route), docsBreadcrumbs(route)] : [articleData(route)]
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function noindexHeadTags(title = SITE_NAME) {
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="robots" content="noindex">`
  ].join('\n    ')
}

function sitemapEntry(route) {
  const lastmod = route.meta?.updated ? `<lastmod>${route.meta.updated}</lastmod>` : ''
  return `  <url><loc>${pageUrl(route.path)}</loc>${lastmod}</url>`
}

export function sitemap(routes) {
  const urls = routes.map(sitemapEntry)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
}
