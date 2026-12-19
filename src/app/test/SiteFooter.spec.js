import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import SiteFooter from '../src/components/SiteFooter.vue'

describe('SiteFooter', () => {
  it('links to every public page and the evidence behind the platform', () => {
    const wrapper = mount(SiteFooter, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const targets = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))
    const hrefs = wrapper.findAll('a').map((link) => link.attributes('href'))
    expect(targets).toEqual(['/docs', '/docs/architecture', '/pricing', '/apps', '/about', '/work-with-me', '/sponsor'])
    expect(hrefs).toEqual(expect.arrayContaining([
      'https://health-dash.testing.trevorism.com',
      'https://active.project.trevorism.com',
      'https://github.com/trevorism'
    ]))
  })
})
