import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import axios from 'axios'
import WorkWithUs from '../src/components/WorkWithUs.vue'

const field = {
  props: ['modelValue', 'label'],
  emits: ['update:modelValue'],
  template: '<input :data-label="label" :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" />'
}

const stubs = {
  HeaderBar: true,
  'va-input': field,
  'va-textarea': field,
  'va-button': { template: '<button class="submit" @click="$emit(\'click\')"><slot /></button>' },
  'va-alert': { template: '<div class="alert"><slot /></div>' }
}

const THANKS = "Thanks. We'll read this and reply by email."

const mountForm = () => mount(WorkWithUs, { global: { stubs } })

const fill = async (wrapper, answers) => {
  for (const [label, value] of Object.entries(answers)) {
    await wrapper.find(`[data-label="${label}"]`).setValue(value)
  }
}

const completeAnswers = {
  Email: 'pat@example.com',
  'Your name': 'Pat',
  'Company or project': 'Order tracker',
  'What do you want built?': 'An API for wholesale orders'
}

describe('WorkWithUs.vue', () => {
  beforeEach(() => {
    vi.spyOn(axios, 'post').mockResolvedValue({ status: 202 })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('asks only what a first reply needs', () => {
    const labels = mountForm().findAll('[data-label]').map((input) => input.attributes('data-label'))
    expect(labels).toEqual(['Email', 'Your name', 'Company or project', 'What do you want built?'])
  })

  it('asks for a valid email before sending anything', async () => {
    const wrapper = mountForm()
    await fill(wrapper, { Email: 'not-an-email' })
    await wrapper.find('.submit').trigger('click')

    expect(axios.post).not.toHaveBeenCalled()
    expect(wrapper.find('.alert').text()).toContain('valid email')
  })

  it('sends a request with nothing but an email', async () => {
    const wrapper = mountForm()
    await fill(wrapper, { Email: 'pat@example.com' })
    await wrapper.find('.submit').trigger('click')
    await flushPromises()

    expect(axios.post.mock.calls[0][1]).toMatchObject({ email: 'pat@example.com', name: '', task: '' })
    expect(wrapper.text()).toContain(THANKS)
  })

  it('sends the answers to the request endpoint and thanks the visitor', async () => {
    const wrapper = mountForm()
    await fill(wrapper, completeAnswers)
    await wrapper.find('.submit').trigger('click')
    await flushPromises()

    const [url, body] = axios.post.mock.calls[0]
    expect(url).toBe('/api/assessment')
    expect(body).toEqual({
      email: 'pat@example.com',
      name: 'Pat',
      business: 'Order tracker',
      task: 'An API for wholesale orders',
      website: ''
    })
    expect(wrapper.text()).toContain(THANKS)
    expect(wrapper.find('form').exists()).toBe(false)
  })

  it('explains when one network has sent too many requests', async () => {
    axios.post.mockRejectedValue({ response: { status: 429 } })
    const wrapper = mountForm()
    await fill(wrapper, completeAnswers)
    await wrapper.find('.submit').trigger('click')
    await flushPromises()

    expect(wrapper.find('.alert').text()).toContain('Too many requests')
  })

  it('offers the email address when anything else goes wrong', async () => {
    axios.post.mockRejectedValue(new Error('offline'))
    const wrapper = mountForm()
    await fill(wrapper, completeAnswers)
    await wrapper.find('.submit').trigger('click')
    await flushPromises()

    expect(wrapper.find('.alert').text()).toContain('feedback@trevorism.com')
  })

  it('keeps the bot trap out of reach of people and keyboards', () => {
    const trap = mountForm().find('.honeypot input')
    expect(trap.attributes('name')).toBe('website')
    expect(trap.attributes('tabindex')).toBe('-1')
    expect(trap.attributes('autocomplete')).toBe('off')
  })
})
