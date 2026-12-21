import { describe, it, expect } from 'vitest'
import { docs, docSections, neighborsOf } from '../src/docs.js'

const DATE = /^\d{4}-\d{2}-\d{2}$/
const SEARCH_SNIPPET_LENGTH = 160

describe('docs', () => {
  it('serves the overview at /docs and every other page beneath it', () => {
    expect(docs[0].path).toBe('/docs')
    for (const doc of docs.slice(1)) {
      expect(doc.path).toBe(`/docs/${doc.slug}`)
    }
  })

  it('describes every page for search results and the sidebar', () => {
    for (const doc of docs) {
      expect(doc.title, doc.slug).toBeTruthy()
      expect(doc.nav, doc.slug).toBeTruthy()
      expect(doc.section, doc.slug).toBeTruthy()
      expect(doc.description.length, doc.slug).toBeLessThanOrEqual(SEARCH_SNIPPET_LENGTH)
      expect(doc.updated, doc.slug).toMatch(DATE)
    }
  })

  it('orders the pages without ties', () => {
    const orders = docs.map((doc) => doc.order)
    expect(new Set(orders).size).toBe(orders.length)
  })

  it('groups the pages into sections in reading order', () => {
    expect(docSections.map((section) => section.name)).toEqual(['Start here', 'Tasks'])
  })

  it('links every task page to the services it documents', () => {
    for (const doc of docs.filter((page) => page.section === 'Tasks')) {
      expect(doc.services?.length, doc.slug).toBeGreaterThan(0)
    }
  })

  it('links every documented service to its spec and its source', () => {
    for (const service of docs.flatMap((doc) => doc.services ?? [])) {
      expect(service.name).toBeTruthy()
      expect(service.baseUrl).toMatch(/^https:\/\/([a-z]+\.)+trevorism\.com$/)
      expect(service.swagger).toMatch(/^https:\/\/([a-z]+\.)+trevorism\.com\//)
      expect(service.source).toMatch(/^https:\/\/github\.com\/trevorism\/[a-z-]+$/)
    }
  })

  it('links each page to its neighbors in reading order', () => {
    expect(neighborsOf(docs[0]).previous).toBeUndefined()
    expect(neighborsOf(docs[0]).next).toBe(docs[1])
    expect(neighborsOf(docs.at(-1)).next).toBeUndefined()
  })

  it('serves a Markdown copy of each page at its path plus .md', () => {
    expect(docs[0].markdownPath).toBe('/docs.md')
    expect(docs.find((doc) => doc.slug === 'auth').markdownPath).toBe('/docs/auth.md')
  })

  it('points the edit link at the page source on GitHub', () => {
    const auth = docs.find((doc) => doc.slug === 'auth')
    expect(auth.editUrl).toBe('https://github.com/trevorism/homepage/blob/master/src/app/src/content/docs/auth.md')
  })
})
