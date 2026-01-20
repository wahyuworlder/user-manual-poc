import Image from 'next/image'
import type { MDXComponents } from 'next-mdx-remote-client/rsc'

export const mdxComponents: MDXComponents = {
  /* ---------- Headings ---------- */
  h1: ({ children }) => (
    <h1 className="mt-8 mb-4 text-4xl font-bold tracking-tight">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-6 mb-3 text-3xl font-semibold tracking-tight">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-5 mb-2 text-2xl font-semibold">{children}</h3>
  ),

  /* ---------- Text ---------- */
  p: ({ children }) => (
    <div className="mb-4 leading-relaxed text-gray-700">{children}</div>
  ),

  /* ---------- Image ---------- */
  img: ({ src, alt }) => (
    <div className="my-6 overflow-hidden rounded-lg border">
      <Image
        src={src ?? ''}
        alt={alt ?? ''}
        width={1200}
        height={600}
        className="h-auto w-full object-cover"
      />
    </div>
  ),

  /* ---------- Video ---------- */
  video: ({ src }) => (
    <video controls className="my-6 w-full rounded-lg border">
      <source src={src} />
    </video>
  ),

  /* ---------- Table ---------- */
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse border text-sm">
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border bg-gray-100 px-4 py-2 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border px-4 py-2">{children}</td>,

  ul: ({ children }) => (
    <ul className="mb-4 list-disc list-inside">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 list-decimal list-inside">{children}</ol>
  ),

  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-4 border-gray-300 bg-gray-50 px-4 py-2 italic text-gray-600">
      {children}
    </blockquote>
  ),

  /* ---------- Code ---------- */
  code: ({ children }) => (
    <code className="relative rounded bg-blue-500 px-3 py-1.5 font-mono text-sm">
      {children}
    </code>
  ),

  /*---Links---*/
  a: ({ children, href }) => (
    <a href={href} className="text-blue-500 hover:underline">
      {children}
    </a>
  ),

  /* ---------- TOC ---------- */
  toc: ({ children }) => (
    <div className="mb-8 rounded-lg border bg-gray-50 p-4">
      <p className="mb-2 font-semibold">Table of Contents</p>
      {children}
    </div>
  ),

  /* ---------- Wrapper ---------- */
  wrapper: ({ children }) => (
    <article className="prose max-w-none">{children}</article>
  ),
}
