import { SITE_NAME, pageUrl } from './seo.js'

const FRONTMATTER = /^---\n[\s\S]*?\n---\n/
const ROOT_RELATIVE_LINK = /\]\(\/(?!\/)/g
const TITLE_SUFFIX = / \| Trevorism.*$/

export function markdownCopy(doc, source) {
  const body = source
    .replace(/\r\n/g, '\n')
    .replace(FRONTMATTER, '')
    .replace(ROOT_RELATIVE_LINK, `](${pageUrl('/')}`)
    .trim()
  return `# ${doc.title}\n\n> ${doc.description}\n\n${body}\n`
}

function linkLine(title, url, description) {
  return `- [${title}](${url}): ${description}`
}

function docLine(doc) {
  return linkLine(doc.title, pageUrl(doc.markdownPath), doc.description)
}

function pageLine(route) {
  const title = route.meta.headline ?? route.meta.title.replace(TITLE_SUFFIX, '')
  return linkLine(title, pageUrl(route.path), route.meta.description)
}

export function llmsTxt({ summary, docSections, pages }) {
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${summary}`,
    '',
    'Each docs page below links to its Markdown copy. Any docs page URL with `.md` appended returns the same copy.',
    ...docSections.flatMap((section) => ['', `## ${section.name}`, '', ...section.pages.map(docLine)]),
    '',
    '## Pages',
    '',
    ...pages.map(pageLine),
    ''
  ].join('\n')
}
