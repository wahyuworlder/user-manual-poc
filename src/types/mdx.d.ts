declare module '*.mdx' {
  import * as React from 'react'

  export interface MDXMeta {
    title: string
    order?: number
    [key: string]: unknown
  }

  const MDXComponent: React.FC & {
    meta?: MDXMeta
  }

  export const meta: MDXMeta
  export default MDXComponent
}
