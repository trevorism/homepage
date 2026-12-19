import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Apps from '../src/components/Apps.vue'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

describe('Apps', () => {
  it('links every app to where it runs', () => {
    const apps = mount(Apps, { global: { stubs } }).findAll('.app')
    expect(apps.length).toBeGreaterThan(0)
    for (const app of apps) {
      expect(app.find('a').attributes('href')).toMatch(/^https:\/\//)
    }
  })

  it('includes the dashboards that watch the platform', () => {
    const hrefs = mount(Apps, { global: { stubs } }).findAll('.app a').map((link) => link.attributes('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['https://health-dash.testing.trevorism.com', 'https://active.project.trevorism.com']))
  })
})
