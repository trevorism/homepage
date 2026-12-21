import { describe, it, expect } from 'vitest'
import { escapeHtml, headTags, noindexHeadTags, pageFile, sitemap, structuredData } from '../src/seo.js'

const docs = { path: '/docs', meta: { title: 'Docs & "APIs"', description: 'Read <this>' } }

describe('seo', () => {
  it('escapes text placed into html', () => {
    expect(escapeHtml('<a href="x">Tom & Jerry</a>')).toBe('&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/a&gt;')
  })

  it('describes a page with its title, description, canonical url and share card', () => {
    const head = headTags(docs)
    expect(head).toContain('<title>Docs &amp; &quot;APIs&quot;</title>')
    expect(head).toContain('<meta name="description" content="Read &lt;this&gt;">')
    expect(head).toContain('<link rel="canonical" href="https://www.trevorism.com/docs">')
    expect(head).toContain('<meta property="og:image" content="https://www.trevorism.com/og-image.jpg">')
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image">')
    expect(head).not.toContain('noindex')
  })

  it('keeps app pages out of the index', () => {
    expect(noindexHeadTags()).toContain('<meta name="robots" content="noindex">')
    expect(noindexHeadTags('Not Found | Trevorism')).toContain('<title>Not Found | Trevorism</title>')
  })

  it('names each page file after its path', () => {
    expect(pageFile('/')).toBe('index.html')
    expect(pageFile('/docs')).toBe('docs.html')
    expect(pageFile('/articles/production')).toBe('articles/production.html')
  })

  it('lists every page in the sitemap', () => {
    const xml = sitemap([{ path: '/' }, docs])
    expect(xml).toContain('<loc>https://www.trevorism.com/</loc>')
    expect(xml).toContain('<loc>https://www.trevorism.com/docs</loc>')
  })

  it('dates the pages that say when they last changed', () => {
    const xml = sitemap([{ path: '/docs/auth', meta: { updated: '2026-12-18' } }, { path: '/' }])
    expect(xml).toContain('<url><loc>https://www.trevorism.com/docs/auth</loc><lastmod>2026-12-18</lastmod></url>')
    expect(xml).toContain('<url><loc>https://www.trevorism.com/</loc></url>')
  })

  const authDoc = {
    path: '/docs/auth',
    meta: {
      title: 'Auth | Trevorism Docs',
      description: 'Sign users in',
      updated: '2026-12-20',
      schemaType: 'TechArticle',
      headline: 'Add sign-in </script> to your app',
      markdownPath: '/docs/auth.md'
    }
  }

  it('describes the home page as the site and its publisher', () => {
    const types = structuredData({ path: '/', meta: {} })['@graph'].map((node) => node['@type'])
    expect(types).toEqual(['WebSite', 'Organization'])
  })

  it('describes a docs page as a dated article under the docs breadcrumb', () => {
    const [article, breadcrumbs] = structuredData(authDoc)['@graph']
    expect(article).toMatchObject({
      '@type': 'TechArticle',
      headline: 'Add sign-in </script> to your app',
      url: 'https://www.trevorism.com/docs/auth',
      dateModified: '2026-12-20',
      publisher: { name: 'Trevorism LLC' }
    })
    expect(breadcrumbs.itemListElement.map((item) => item.item)).toEqual([
      'https://www.trevorism.com/docs',
      'https://www.trevorism.com/docs/auth'
    ])
  })

  it('gives pages without a schema type no structured data', () => {
    expect(structuredData(docs)).toBeNull()
    expect(headTags(docs)).not.toContain('application/ld+json')
  })

  it('embeds the structured data without letting it close its script tag', () => {
    const head = headTags(authDoc)
    const json = head.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1]
    expect(json).not.toContain('<')
    expect(JSON.parse(json)['@graph'][0].headline).toBe('Add sign-in </script> to your app')
  })

  it('points docs pages at their Markdown copy', () => {
    expect(headTags(authDoc)).toContain('<link rel="alternate" type="text/markdown" href="https://www.trevorism.com/docs/auth.md">')
    expect(headTags(docs)).not.toContain('text/markdown')
  })
})
