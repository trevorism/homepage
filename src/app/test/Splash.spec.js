import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import Splash from '../src/components/Splash.vue'
import { paths, services } from '../src/platform.js'
import { docs } from '../src/docs.js'

const stubs = { HeaderBar: true, RouterLink: RouterLinkStub }

const mountHome = () => mount(Splash, { global: { stubs } })

const linkTargets = (wrapper, selector) =>
  wrapper.find(selector).findAllComponents(RouterLinkStub).map((link) => link.props('to'))

describe('Splash', () => {
  it('introduces the platform as pluggable microservices', () => {
    const hero = mountHome().find('.page-hero')
    expect(hero.find('h1').text()).toBe('The foundation for every app')
    expect(hero.text()).toContain('pluggable microservice platform')
  })

  it('sends visitors to the docs first and the source second', () => {
    const wrapper = mountHome()
    expect(wrapper.find('.hero-primary').findComponent(RouterLinkStub).props('to')).toBe('/docs')
    expect(wrapper.find('.page-hero a[href="https://github.com/trevorism"]').exists()).toBe(true)
  })

  it('links each service to the docs page that covers it', () => {
    const docPaths = docs.map((doc) => doc.path)
    const targets = linkTargets(mountHome(), '.services')
    expect(targets).toEqual(services.map((service) => service.to))
    for (const target of targets) {
      expect(docPaths, target).toContain(target.split('#')[0])
    }
  })

  it('points to the architecture for how it is built', () => {
    expect(linkTargets(mountHome(), '.built')).toEqual(['/docs/architecture'])
  })

  it('offers paths to study it, build on it, or have it built', () => {
    expect(linkTargets(mountHome(), '.paths')).toEqual(paths.map((path) => path.to))
    expect(paths.map((path) => path.to)).toEqual(['/docs/architecture', '/docs/quickstart', '/work-with-us'])
  })
})
