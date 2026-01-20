export function parseUserManualApp(appParam?: string) {
  if (!appParam) return null

  const parts = appParam.split('/')

  return {
    app: parts[0], // knowledge-bank | improver
    section: parts[1] ?? null, // introduction
    subSection: parts[2] ?? null, // add-user
  }
}
