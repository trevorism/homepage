import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, RouterLinkStub, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import DocsPage from '../src/components/DocsPage.vue'
import { docs, neighborsOf } from '../src/docs.js'

const authDoc = docs.find((doc) => doc.slug === 'auth')

let router
let wrapper

const mountPage = async (doc = authDoc) => {
  router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:path(.*)*', component: { template: '<div />' } }] })
  vi.spyOn(router, 'push')
  wrapper = mount(DocsPage, {
    props: { doc },
    attachTo: document.body,
    global: { plugins: [router], stubs: { HeaderBar: true, RouterLink: RouterLinkStub } }
  })
  await flushPromises()
  return wrapper
}

const linkTargets = (selector) =>
  wrapper.find(selector).findAllComponents(RouterLinkStub).map((link) => link.props('to'))

const clickLinkInArticle = async (href, init = {}) => {
  const link = document.createElement('a')
  link.setAttribute('href', href)
  wrapper.find('.docs-article').element.appendChild(link)
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init })
  link.dispatchEvent(event)
  await flushPromises()
  return event
}

describe('DocsPage', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockResolvedValue() }, configurable: true })
  })

  afterEach(() => {
    wrapper?.unmount()
    vi.restoreAllMocks()
  })

  it('titles the page and renders its markdown', async () => {
    await mountPage()
    expect(wrapper.find('h1').text()).toBe(authDoc.title)
    expect(wrapper.find('.docs-article h2').exists()).toBe(true)
    expect(wrapper.find('.docs-article pre').exists()).toBe(true)
  })

  it('lists every docs page in the sidebar', async () => {
    await mountPage()
    expect(linkTargets('.docs-nav')).toEqual(docs.map((doc) => doc.path))
  })

  it('links to the previous and next pages and to the page source', async () => {
    await mountPage()
    const { previous, next } = neighborsOf(authDoc)
    expect(linkTargets('footer')).toEqual([previous.path, next.path])
    expect(wrapper.find('footer a[href^="https://github.com"]').attributes('href')).toBe(authDoc.editUrl)
  })

  it('lists the base url, spec and source of each service the page documents', async () => {
    await mountPage()
    const box = wrapper.find('.service-box')
    for (const service of authDoc.services) {
      expect(box.text()).toContain(service.baseUrl)
      expect(box.find(`a[href="${service.swagger}"]`).exists()).toBe(true)
      expect(box.find(`a[href="${service.source}"]`).exists()).toBe(true)
    }
  })

  it('builds an on-this-page list from the section headings', async () => {
    await mountPage()
    const headingIds = wrapper.findAll('.docs-article h2').map((heading) => heading.attributes('id'))
    const tocTargets = wrapper.findAll('.docs-toc a').map((link) => link.attributes('href'))
    expect(tocTargets).toEqual(headingIds.map((id) => `#${id}`))
  })

  it('copies the code of a block when its copy button is pressed', async () => {
    await mountPage()
    const blocks = wrapper.findAll('.docs-article pre')
    expect(wrapper.findAll('.docs-article .copy-button')).toHaveLength(blocks.length)

    await blocks[0].find('.copy-button').trigger('click')
    await flushPromises()

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(blocks[0].find('code').text())
    expect(blocks[0].find('.copy-button').text()).toBe('Copied')
  })

  it('follows internal links without reloading the page', async () => {
    await mountPage()
    const event = await clickLinkInArticle('/docs/concepts')
    expect(event.defaultPrevented).toBe(true)
    expect(router.push).toHaveBeenCalledWith('/docs/concepts')
  })

  it('leaves external links and modified clicks to the browser', async () => {
    await mountPage()
    expect((await clickLinkInArticle('https://github.com/trevorism')).defaultPrevented).toBe(false)
    expect((await clickLinkInArticle('/docs/concepts', { ctrlKey: true })).defaultPrevented).toBe(false)
    expect(router.push).not.toHaveBeenCalled()
  })
})
