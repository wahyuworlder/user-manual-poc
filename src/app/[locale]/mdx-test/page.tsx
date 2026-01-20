import AppLayout from '@/app/components/layout/AppLayout'
import Sidebar from '@/app/components/Sidebar'
import { fetchKnowledgeBank } from '@/lib/knowledgeBank'
import { Suspense } from 'react'
import { MDXRemote } from 'next-mdx-remote-client/rsc'

import { mdxComponents } from '@/mdx-components' 
import { mdxOptions } from './mdxOptions' 

export default async function KnowledgeBankPage() {
  const data = await fetchKnowledgeBank()

  if (!data) {
    return <p>Content not found</p>
  }

  const { title, pages } = data

  // default page
  const activePage = pages[0]

  const sidebarItems = pages.map((page) => ({
    title: page.title,
    href: `#${page.slug}`,
  }))

  return (
    <AppLayout
      title={title}
      sidebar={<Sidebar items={sidebarItems} />}
    >
      <h1 className="mb-6 text-3xl font-bold">
        {activePage.title}
      </h1>

      <Suspense fallback={<p>Loading content...</p>}>
        <MDXRemote
          source={activePage.mdx}
          components={mdxComponents}
          options={mdxOptions}
        />
      </Suspense>
    </AppLayout>
  )
}


// import AppLayout from '@/app/components/layout/AppLayout'
// import Sidebar from '@/app/components/Sidebar'
// import { fetchKnowledgeBank } from '@/lib/knowledgeBank'

// import { Suspense } from 'react'
// import { MDXRemote } from 'next-mdx-remote-client/rsc'
// import type {
//   MDXComponents,
//   MDXRemoteOptions,
// } from 'next-mdx-remote-client/rsc'
// import RemarkFlexibleToc from 'remark-flexible-toc'

// /* -----------------------------
//  * Custom MDX Components
//  * ----------------------------- */
// function Test({ message }: { message: string }) {
//   return <div className="rounded bg-blue-100 p-4 text-blue-900">{message}</div>
// }

// const options: MDXRemoteOptions = {
//   mdxOptions: {
//     remarkPlugins: [
//       // ...
//       RemarkFlexibleToc, // <---------
//     ],
//   },
//   parseFrontmatter: true,
//   vfileDataIntoScope: 'toc', // <---------
// }

// const mdxComponents: MDXComponents = {
//   Test,
//   wrapper({ children }) {
//     return <div className="prose max-w-none">{children}</div>
//   },
// }

// /* -----------------------------
//  * Page
//  * ----------------------------- */
// export default async function KnowledgeBankPage() {
//   const data = await fetchKnowledgeBank()

//   if (!data) {
//     return <p>Content not found</p>
//   }

//   const { title, pages } = data

//   // tanpa params → pakai default / pertama
//   const activePage = pages[0]

//   const sidebarItems = pages.map((page) => ({
//     title: page.title,
//     href: `/en/knowledge-bank#${page.slug}`, // anchor-based
//   }))

//   return (
//     <AppLayout title={title} sidebar={<Sidebar items={sidebarItems} />}>
//       <h1 className="mb-4 text-2xl font-semibold">{activePage.title}</h1>

//       <Suspense fallback={<p>Loading content...</p>}>
//         <MDXRemote
//           source={activePage.mdx}
//           components={mdxComponents}
//           options={options}
//         />
//       </Suspense>

//       <MDXRemote
//         source={`---
// title: "MDX Remote Test"
// ---

// Some **bold text** in MDX

// # This is a test of MDX Remote

// <Test message="Hello from the Test component!" />

// Here is a table of contents:

// <toc />

// ### Section 1

// Content for section 1.

// ## Section 2

// Content for section 2.
// `}
//         components={mdxComponents}
//         options={options}
//       />
//     </AppLayout>
//   )
// }

