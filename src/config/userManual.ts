import ImproverPage from '@/app/[locale]/improver/page'
import KnowledgeBankPage from '@/app/[locale]/knowledge-bank/page'
import { USER_MANUAL_APP } from '@/constants/index'

export const USER_MANUAL_PAGE_MAP = {
  [USER_MANUAL_APP.IMPROVER]: {
    title: 'Improver',
    Page: ImproverPage,
  },
  [USER_MANUAL_APP.KNOWLEDGE_BANK]: {
    title: 'Knowledge Bank',
    Page: KnowledgeBankPage,
  },
}
