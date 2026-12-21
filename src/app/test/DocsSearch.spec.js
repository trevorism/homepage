import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, RouterLinkStub, flushPromises } from '@vue/test-utils'
import DocsSearch from '../src/components/DocsSearch.vue'
import { loadPagefind } from '../src/search.js'

vi.mock('../src/search.js', () => ({ loadPagefind: vi.fn() }))

const authPage = { url: '/docs/auth', meta: { title: 'Auth' }, excerpt: 'refresh <mark>tokens</mark>' }

const pagefindFinding = (pages) => ({
  debouncedSearch: vi.fn().mockResolvedValue({ results: pages.map((page) => ({ data: () => Promise.resolve(page) })) })
})

const mountSearch = () => mount(DocsSearch, { global: { stubs: { RouterLink: RouterLinkStub } } })

const type = async (wrapper, text) => {
  await wrapper.find('input').setValue(text)
  await flushPromises()
}

describe('DocsSearch', () => {
  beforeEach(() => {
    loadPagefind.mockReset()
  })

  it('links each matching page with its highlighted excerpt', async () => {
    loadPagefind.mockResolvedValue(pagefindFinding([authPage]))
    const wrapper = mountSearch()
    await type(wrapper, 'tokens')
    const link = wrapper.findComponent(RouterLinkStub)
    expect(link.props('to')).toBe('/docs/auth')
    expect(link.text()).toContain('Auth')
    expect(link.find('mark').text()).toBe('tokens')
  })

  it('says so when nothing matches', async () => {
    loadPagefind.mockResolvedValue(pagefindFinding([]))
    const wrapper = mountSearch()
    await type(wrapper, 'zebra')
    expect(wrapper.find('.docs-search-empty').text()).toBe('No matches')
  })

  it('clears the results when the query is emptied', async () => {
    loadPagefind.mockResolvedValue(pagefindFinding([authPage]))
    const wrapper = mountSearch()
    await type(wrapper, 'tokens')
    await type(wrapper, '  ')
    expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(false)
    expect(wrapper.find('.docs-search-empty').exists()).toBe(false)
  })

  it('clears the search after following a result', async () => {
    loadPagefind.mockResolvedValue(pagefindFinding([authPage]))
    const wrapper = mountSearch()
    await type(wrapper, 'tokens')
    await wrapper.findComponent(RouterLinkStub).trigger('click')
    expect(wrapper.find('input').element.value).toBe('')
    expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(false)
  })

  it('ignores a search that a newer keystroke superseded', async () => {
    loadPagefind.mockResolvedValue({ debouncedSearch: vi.fn().mockResolvedValue(null) })
    const wrapper = mountSearch()
    await type(wrapper, 'tok')
    expect(wrapper.find('.docs-search-empty').exists()).toBe(false)
  })

  it('shows nothing when the search index is unavailable', async () => {
    loadPagefind.mockRejectedValue(new Error('no index'))
    const wrapper = mountSearch()
    await type(wrapper, 'tokens')
    expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(false)
  })
})
