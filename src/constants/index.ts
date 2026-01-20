// src/constants/userManual.ts
export const USER_MANUAL_APP = {
  IMPROVER: 'improver',
  KNOWLEDGE_BANK: 'knowledge-bank',
} as const

export type UserManualApp =
  (typeof USER_MANUAL_APP)[keyof typeof USER_MANUAL_APP]
