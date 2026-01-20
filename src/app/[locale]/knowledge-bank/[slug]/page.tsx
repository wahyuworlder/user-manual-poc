import AppLayout from '@/app/components/layout/AppLayout'
import Sidebar from '@/app/components/Sidebar'
import { fetchKnowledgeBank } from '@/lib/knowledgeBank'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote-client/rsc'
import { Suspense } from 'react'

import { mdxComponents } from '@/mdx-components' 
import { mdxOptions } from '../../mdx-test/mdxOptions' 

type Props = {
  params: {
    locale: string
    slug: string
  }
}

export default async function KnowledgeBankSlugPage({
  params,
}: Props) {
  const data = await fetchKnowledgeBank()
  if (!data) notFound()

  const { title, pages } = data

  const activePage = pages.find(
    (page) => page.slug === params.slug
  )

  if (!activePage) notFound()

  const sidebarItems = pages.map((page) => ({
    title: page.title,
    href: `/${params.locale}/knowledge-bank/${page.slug}`,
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
