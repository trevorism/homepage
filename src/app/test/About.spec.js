import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import About from '../src/components/About.vue'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

describe('About', () => {
  it('introduces Trevor and links to the source', () => {
    const wrapper = mount(About, { global: { stubs } })

    expect(wrapper.text()).toContain("I'm Trevor")
    expect(wrapper.find('a[href="https://github.com/trevorism"]').exists()).toBe(true)
  })

  it('links to the apps and to the contact form', () => {
    const targets = mount(About, { global: { stubs } })
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props('to'))
    expect(targets).toEqual(['/apps', '/work-with-me'])
  })
})
