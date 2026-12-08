import MainLayout from '../layouts/MainLayout'
import { useLanguage } from '../i18n/LanguageContext'

export default function PlanningChecklistPage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="page-heading checklist-heading">
        <p className="eyebrow">{copy.checklist.eyebrow}</p>
        <h1>{copy.checklist.title}</h1>
        <p>{copy.checklist.description}</p>
        <button className="button primary print-checklist" type="button" onClick={() => window.print()}>
          {copy.checklist.print}
        </button>
        <p className="print-hint">{copy.checklist.printHint}</p>
      </section>
      <section className="checklist-sections">
        {copy.checklist.sections.map((section, sectionIndex) => (
          <fieldset key={section.title}>
            <legend>{section.title}</legend>
            {section.items.map((item, itemIndex) => {
              const id = `checklist-${sectionIndex}-${itemIndex}`
              return (
                <label key={item} htmlFor={id}>
                  <input id={id} type="checkbox" />
                  <span>{item}</span>
                </label>
              )
            })}
          </fieldset>
        ))}
      </section>
    </MainLayout>
  )
}
