const CONTENT_FOLDER = 'src/app/src/content/docs/'
const SOURCE_BASE = 'https://github.com/trevorism/homepage/blob/master/'

const modules = import.meta.glob('./content/docs/*.md', { eager: true })

function slugOf(file) {
  return file.slice(file.lastIndexOf('/') + 1, -'.md'.length)
}

function toDoc([file, module]) {
  const { default: component, ...frontmatter } = module
  const slug = slugOf(file)
  const path = slug === 'index' ? '/docs' : `/docs/${slug}`
  return {
    ...frontmatter,
    slug,
    path,
    markdownPath: `${path}.md`,
    editUrl: `${SOURCE_BASE}${CONTENT_FOLDER}${slug}.md`,
    component
  }
}

export const docs = Object.entries(modules)
  .map(toDoc)
  .sort((first, second) => first.order - second.order)

export const docSections = [...new Set(docs.map((doc) => doc.section))].map((name) => ({
  name,
  pages: docs.filter((doc) => doc.section === name)
}))

export function neighborsOf(doc) {
  const index = docs.findIndex((page) => page.slug === doc.slug)
  return { previous: docs[index - 1], next: docs[index + 1] }
}
