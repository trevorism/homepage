import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import About from '../src/components/About.vue'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

describe('About', () => {
  it('introduces the company and links to the source', () => {
    const wrapper = mount(About, { global: { stubs } })

    expect(wrapper.text()).toContain('Trevorism LLC builds and operates Trevorism')
    expect(wrapper.find('a[href="https://github.com/trevorism"]').exists()).toBe(true)
  })

  it('links to the production checklist, the apps and the contact form', () => {
    const targets = mount(About, { global: { stubs } })
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props('to'))
    expect(targets).toEqual(['/articles/production', '/apps', '/work-with-us'])
  })
})
