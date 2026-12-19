import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Sponsor from '../src/components/Sponsor.vue'

const stubs = { HeaderBar: true, Stripe: true }

describe('Sponsor', () => {
  it('offers the one-time payment form', () => {
    const wrapper = mount(Sponsor, { global: { stubs } })

    expect(wrapper.text()).toContain('Payments go through Stripe')
    expect(wrapper.findComponent({ name: 'Stripe' }).exists()).toBe(true)
  })
})
