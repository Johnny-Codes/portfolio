// Prerendered pages: the `id` is passed to <App page> and must match the
// data-page attribute on that HTML file's #root element.
export const pages = [
  { id: 'home', html: 'index.html' },
  { id: 'websites', html: 'websites/index.html' },
  { id: 'ai-integration', html: 'ai-integration/index.html' },
  { id: 'ai-guide', html: 'guides/ai-for-alabama-businesses/index.html' },
  { id: 'north-alabama', html: 'north-alabama/index.html' },
]

export const PAGE_IDS = pages.map((p) => p.id)
