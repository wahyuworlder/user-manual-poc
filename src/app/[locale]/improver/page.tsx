import { redirect } from 'next/navigation'
import { fetchKnowledgeBank } from '@/lib/knowledgeBank'

export default async function KnowledgeBankIndex({
  params,
}: {
  params: { locale: string }
}) {
  const data = await fetchKnowledgeBank()
  if (!data) return null

  const firstPage = data.pages[0]

  redirect(`/${params.locale}/knowledge-bank/${firstPage.slug}`)
}
