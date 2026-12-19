import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Splash from '../src/components/Splash.vue'
import { layers, practices, requestSteps } from '../src/platform.js'
import { articles } from '../src/articles.js'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

const mountHome = () => mount(Splash, { global: { stubs } })

const linkTargets = (wrapper, selector) =>
  wrapper.find(selector).findAllComponents(RouterLinkStub).map((link) => link.props('to'))

describe('Splash', () => {
  it('introduces the platform as a live reference implementation', () => {
    const hero = mountHome().find('.page-hero')
    expect(hero.find('h1').text()).toBe('The foundation every app needs, running in production')
    expect(hero.text()).toContain('A live reference implementation')
  })

  it('sends visitors to the docs first and the source second', () => {
    const wrapper = mountHome()
    expect(wrapper.find('.hero-primary').findComponent(RouterLinkStub).props('to')).toBe('/docs')
    expect(wrapper.find('.page-hero a[href="https://github.com/trevorism"]').exists()).toBe(true)
  })

  it('names the stack it is built with', () => {
    expect(mountHome().find('.stack').text()).toContain('Micronaut')
  })

  it('summarizes each layer of the platform with links to its source', () => {
    const cards = mountHome().findAll('.layer')
    expect(cards).toHaveLength(layers.length)
    cards.forEach((card, index) => {
      expect(card.find('h3').text()).toBe(layers[index].name)
      const hrefs = card.findAll('a[href]').map((link) => link.attributes('href'))
      expect(hrefs).toEqual(layers[index].services.map((service) => service.href))
    })
  })

  it('walks one request through the platform in order', () => {
    const steps = mountHome().findAll('.step')
    expect(steps.map((step) => step.find('h3').text())).toEqual(requestSteps.map((step) => step.title))
  })

  it('shows the practices behind every service and links to the architecture', () => {
    const wrapper = mountHome()
    expect(wrapper.findAll('.practice')).toHaveLength(practices.length)
    expect(linkTargets(wrapper, '.practices')).toContain('/docs/architecture')
  })

  it('offers a path to study the platform and a path to build on it', () => {
    const targets = linkTargets(mountHome(), '.paths')
    expect(targets).toEqual(expect.arrayContaining(['/docs/architecture', '/docs/quickstart', '/pricing', '/work-with-me']))
  })

  it('lists the articles', () => {
    expect(linkTargets(mountHome(), '.writing')).toEqual(articles.map((article) => article.path))
  })

  it('keeps every source link pointed at a public repository', () => {
    const hrefs = mountHome().findAll('a[href^="https://github.com"]').map((link) => link.attributes('href'))
    for (const href of hrefs) {
      expect(href).toMatch(/^https:\/\/github\.com\/trevorism(\/[a-z0-9-]+)?$/)
    }
  })
})
