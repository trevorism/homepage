const PAGEFIND_URL = '/pagefind/pagefind.js'

let pagefind

export function loadPagefind() {
  pagefind ??= import(/* @vite-ignore */ PAGEFIND_URL).catch((error) => {
    pagefind = undefined
    throw error
  })
  return pagefind
}
