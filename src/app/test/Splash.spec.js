import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Splash from '../src/components/Splash.vue'
import { docs } from '../src/docs.js'

const stubs = {
  HeaderBar: true,
  RouterLink: RouterLinkStub,
  'va-button': { props: ['to'], template: '<a class="va-button" :data-to="to"><slot /></a>' }
}

const mountHome = () => mount(Splash, { global: { stubs } })

describe('Splash', () => {
  it('starts visitors at the quickstart', () => {
    expect(mountHome().find('.va-button').attributes('data-to')).toBe('/docs/quickstart')
  })

  it('shows a working request before anything else', () => {
    const example = mountHome().find('.home-example').text()
    expect(example).toContain('https://auth.trevorism.com/token')
    expect(example).toContain('Authorization: Bearer $TOKEN')
  })

  it('lists one row per task with its first call and its docs page', () => {
    const tasks = docs.filter((doc) => doc.task)
    const rows = mountHome().findAll('tbody tr')
    expect(rows).toHaveLength(tasks.length)
    rows.forEach((row, index) => {
      expect(row.text()).toContain(tasks[index].task)
      expect(row.text()).toContain(tasks[index].firstCall)
      expect(row.findComponent(RouterLinkStub).props('to')).toBe(tasks[index].path)
    })
  })

  it('points to evidence anyone can check', () => {
    const hrefs = mountHome().findAll('section a').map((link) => link.attributes('href'))
    expect(hrefs).toEqual(expect.arrayContaining([
      'https://health-dash.testing.trevorism.com',
      'https://active.project.trevorism.com',
      'https://github.com/trevorism'
    ]))
  })
})
