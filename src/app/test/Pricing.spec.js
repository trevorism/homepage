import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Pricing from '../src/components/Pricing.vue'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

describe('Pricing', () => {
  it('prices the tenant at ten dollars a month', () => {
    expect(mount(Pricing, { global: { stubs } }).text()).toContain('$10 a month')
  })

  it('starts each plan where it can actually be started', () => {
    const targets = mount(Pricing, { global: { stubs } })
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props('to'))
    expect(targets).toEqual(expect.arrayContaining(['/tenant', '/register', '/work-with-me']))
  })

  it('states the limits plainly', () => {
    expect(mount(Pricing, { global: { stubs } }).text()).toContain('there is no SLA')
  })
})
