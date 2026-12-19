import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Pricing from '../src/components/Pricing.vue'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

const mountPricing = () => mount(Pricing, { global: { stubs } })

describe('Pricing', () => {
  it('prices the tenant at ten dollars a month', () => {
    expect(mountPricing().text()).toContain('$10 a month')
  })

  it('keeps the source and docs free', () => {
    const plan = mountPricing().findAll('.plan')[0]
    expect(plan.text()).toContain('$0')
    expect(plan.find('a[href="https://github.com/trevorism"]').exists()).toBe(true)
  })

  it('starts each plan where it can actually be started', () => {
    const targets = mountPricing()
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props('to'))
    expect(targets).toEqual(expect.arrayContaining(['/tenant', '/register', '/work-with-me']))
  })

  it('states the limits plainly', () => {
    expect(mountPricing().text()).toContain('there is no SLA')
  })
})
