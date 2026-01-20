import FirstContent from './first-content.mdx'
import SecondContent from './second-content.mdx'

export const improverDocs = [
  {
    slug: 'first-content',
    meta: FirstContent.meta,
    Content: FirstContent,
  },
  {
    slug: 'second-content',
    meta: SecondContent.meta,
    Content: SecondContent,
  },
].sort((a, b) => a.meta.order - b.meta.order)
