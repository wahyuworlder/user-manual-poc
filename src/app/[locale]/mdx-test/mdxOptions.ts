import RemarkFlexibleToc from 'remark-flexible-toc'
import type { MDXRemoteOptions } from 'next-mdx-remote-client/rsc'

export const mdxOptions: MDXRemoteOptions = {
  mdxOptions: {
    remarkPlugins: [RemarkFlexibleToc],
  },
  parseFrontmatter: true,
}
