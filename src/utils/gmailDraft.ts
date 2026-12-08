import { siteConfig } from '../config/siteConfig'

export type GmailDraftField = {
  label: string
  value: string
}

function createDraftBody(fields: GmailDraftField[]) {
  return fields.map(({ label, value }) => `${label}: ${value.trim()}`).join('\r\n')
}

export function createGmailDraft(subject: string, fields: GmailDraftField[]) {
  const gmailUrl = new URL('https://mail.google.com/mail/')
  gmailUrl.searchParams.set('view', 'cm')
  gmailUrl.searchParams.set('fs', '1')
  gmailUrl.searchParams.set('to', siteConfig.businessEmail)
  gmailUrl.searchParams.set('su', subject)
  gmailUrl.searchParams.set('body', createDraftBody(fields))
  return gmailUrl.toString()
}

export function createEmailAppDraft(subject: string, fields: GmailDraftField[]) {
  const encodedSubject = encodeURIComponent(subject)
  const encodedBody = encodeURIComponent(createDraftBody(fields))
  return `mailto:${siteConfig.businessEmail}?subject=${encodedSubject}&body=${encodedBody}`
}

export function openGmailDraft(url: string) {
  const gmailWindow = window.open(url, '_blank')
  if (gmailWindow) gmailWindow.opener = null
}
