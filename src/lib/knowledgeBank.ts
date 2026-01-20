import { getFirestore } from 'firebase-admin/firestore'
import { initFirebaseAdmin } from './firebaseAdmin'

export type ManualPage = {
  id: string
  title: string
  slug: string
  mdx: string
}

export type ManualData = {
  title: string
  pages: ManualPage[]
}

initFirebaseAdmin()
const db = getFirestore()

export async function fetchKnowledgeBank(): Promise<ManualData | null> {
  const snap = await db
    .collection('knowledge-bank')
    .doc('introduction')
    .get()

  if (!snap.exists) return null

  return snap.data() as ManualData
}
