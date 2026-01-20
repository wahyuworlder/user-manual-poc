import { ReactNode } from 'react'
import { compileMDX } from 'next-mdx-remote/rsc'

type Props =
  | { source: string; content?: never }
  | { content: ReactNode; source?: never }

export default async function MDXRenderer(props: Props) {
  // MODE 1: MDX dari file (.mdx) → <FirstContent />
  if ('content' in props) {
    return (
      <article className="prose max-w-none">
        {props.content}
      </article>
    )
  }

  // MODE 2: MDX dari Firebase (string)
  if (!props.source?.trim()) return null

  const { content } = await compileMDX({
    source: props.source,
    options: { parseFrontmatter: true },
  })

  return (
    <article className="prose max-w-none">
      {content}
    </article>
  )
}
