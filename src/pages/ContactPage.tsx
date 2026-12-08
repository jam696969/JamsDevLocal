import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { siteConfig } from '../config/siteConfig'
import { demoCategories } from '../data/demos'
import { useLanguage } from '../i18n/LanguageContext'
import { createEmailAppDraft, createGmailDraft, openGmailDraft } from '../utils/gmailDraft'

export default function ContactPage() {
  const [gmailDraftUrl, setGmailDraftUrl] = useState('')
  const [emailAppDraftUrl, setEmailAppDraftUrl] = useState('')
  const [searchParams] = useSearchParams()
  const { copy } = useLanguage()
  const requestedCategory = searchParams.get('category')
  const selectedCategory = demoCategories.find((demo) => demo.slug === requestedCategory)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '')
    const senderEmail = String(formData.get('email') ?? '')
    const message = String(formData.get('message') ?? '')
    const subject = selectedCategory
      ? `${selectedCategory.name} website inquiry from ${name}`
      : `Website inquiry from ${name}`
    const fields = [
      { label: 'Name', value: name },
      { label: 'Email', value: senderEmail },
      ...(selectedCategory ? [{ label: 'Interested demo', value: selectedCategory.name }] : []),
      { label: 'Project details', value: message },
    ]
    const gmailUrl = createGmailDraft(subject, fields)
    setGmailDraftUrl(gmailUrl)
    setEmailAppDraftUrl(createEmailAppDraft(subject, fields))
    openGmailDraft(gmailUrl)
  }

  return (
    <MainLayout>
      <section className="contact-layout">
        <div>
          <p className="eyebrow">{copy.contact.eyebrow}</p>
          <h1>{copy.contact.title}</h1>
          <p>{copy.contact.description}</p>
        </div>
        <form className="project-form" onSubmit={handleSubmit}>
          <label>{copy.contact.name}<input name="name" autoComplete="name" placeholder={copy.contact.namePlaceholder} required /></label>
          <label>{copy.contact.email}<input name="email" type="email" autoComplete="email" placeholder={copy.contact.emailPlaceholder} required /></label>
          <label>{copy.contact.details}<textarea name="message" placeholder={copy.contact.detailsPlaceholder} required rows={4} /></label>
          <button className="button primary" type="submit">{copy.contact.submit}</button>
          {gmailDraftUrl && (
            <p className="contact-form-status" role="status">
              {copy.contact.gmailStatus} {siteConfig.businessEmail}. {copy.contact.gmailReview}{' '}
              <a href={gmailDraftUrl} target="_blank" rel="noopener noreferrer">{copy.contact.gmailFallback}</a>
              {' · '}
              <a href={emailAppDraftUrl}>{copy.contact.emailAppFallback}</a>.
            </p>
          )}
        </form>
      </section>
    </MainLayout>
  )
}
