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

// const knowledgeBankDummy = {
//   title: 'Knowledge Bank',
//   docs: [
//     {
//       id: '1',
//       title: 'Getting Started',
//       slug: 'getting-started',
//       mdx: 'Contoh Getting Started',
//     },
//     {
//       id: '2',
//       title: 'Advanced Topics',
//       slug: 'advanced-topics',
//       mdx: 'Contoh Advanced Topics',
//     },
//     {
//       id: '3',
//       title: 'User Management',
//       slug: 'best-practices',
//       docs: [
//         {
//           id: '3-1',
//           title: 'User Management',
//           slug: 'user-management',
//           mdx: 'Contoh User Management',
//         },
//         {
//           id: '3-2',
//           title: 'Roles and Permissions',
//           slug: 'roles-and-permissions',
//           mdx: 'Contoh Roles and Permissions',
//         },
//       ],
//     },
//   ],
// }
