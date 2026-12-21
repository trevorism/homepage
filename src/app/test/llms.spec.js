import { describe, it, expect } from 'vitest'
import { llmsTxt, markdownCopy } from '../src/llms.js'

const authDoc = {
  title: 'Add sign-in to your app',
  description: 'Sign users in with one request.',
  path: '/docs/auth',
  markdownPath: '/docs/auth.md'
}

const source = [
  '---',
  'title: Add sign-in to your app',
  'order: 4',
  '---',
  '',
  'Read [the tenants page](/docs/tenants) or [Swagger](https://auth.trevorism.com/help).',
  ''
].join('\r\n')

describe('llms', () => {
  it('turns a docs source into a standalone Markdown copy', () => {
    expect(markdownCopy(authDoc, source)).toBe(
      '# Add sign-in to your app\n\n' +
        '> Sign users in with one request.\n\n' +
        'Read [the tenants page](https://www.trevorism.com/docs/tenants) or [Swagger](https://auth.trevorism.com/help).\n'
    )
  })

  it('lists the docs by section with links to their Markdown copies, then the other pages', () => {
    const text = llmsTxt({
      summary: 'A live reference platform.',
      docSections: [{ name: 'Tasks', pages: [authDoc] }],
      pages: [
        { path: '/pricing', meta: { title: 'Pricing | Trevorism', description: 'Ten dollars a month.' } },
        { path: '/articles/trends', meta: { title: 'Trends | Trevorism', headline: 'Technology Trends', description: 'Where computing goes.' } }
      ]
    })
    expect(text.startsWith('# Trevorism\n\n> A live reference platform.\n')).toBe(true)
    expect(text).toContain('## Tasks\n\n- [Add sign-in to your app](https://www.trevorism.com/docs/auth.md): Sign users in with one request.')
    expect(text).toContain('## Pages\n\n- [Pricing](https://www.trevorism.com/pricing): Ten dollars a month.')
    expect(text).toContain('- [Technology Trends](https://www.trevorism.com/articles/trends): Where computing goes.')
  })
})
