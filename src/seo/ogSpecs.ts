import { getMessages } from '../i18n/messages'
import type { AppLocale } from '../i18n/config'
import { OG_IMAGE_SECTIONS } from './ogImages'
import { localizedPath } from '../i18n/paths'

const LABELS: Record<string, { en: string; nl: string }> = {
  home: { en: 'AI for SMEs · Belgium', nl: "AI voor kmo's · België" },
  websites: { en: 'Websites with AI', nl: 'Websites met AI' },
  'ai-automations': { en: 'AI automations', nl: 'AI-automatisaties' },
  portfolio: { en: 'Portfolio', nl: 'Portfolio' },
  blog: { en: 'Blog & insights', nl: 'Blog & inzichten' },
  'current-projects': { en: 'Current projects', nl: 'Lopende projecten' },
  'how-it-works': { en: 'How we work', nl: 'Werkwijze' },
  reviews: { en: 'Client reviews', nl: 'Reviews' },
  about: { en: 'About', nl: 'Over ons' },
  contact: { en: 'Contact', nl: 'Contact' },
  workshops: { en: 'AI workshops', nl: 'AI-workshops' },
  'workshops-incompany': { en: 'AI workshops · in-company', nl: 'AI-workshops · incompany' },
  'workshops-1-1': { en: 'AI workshops · 1:1', nl: 'AI-workshops · 1:1' },
  'ai-talks': { en: 'AI talks & workshops', nl: 'AI-lezingen & workshops' },
  'group-workshop': { en: 'Group workshop · 10 Jan 2027', nl: 'Groepsworkshop · 10 jan 2027' },
  'ai-masterclass': { en: 'AI masterclass · interest list', nl: 'Masterclass AI · interesselijst' },
  'ai-assistant': { en: 'Internal AI assistant', nl: 'Interne AI-assistent' },
  privacy: { en: 'Privacy policy', nl: 'Privacy' },
  terms: { en: 'Terms of service', nl: 'Voorwaarden' },
}

/** Data for scripts/generate-og-images.mjs (one branded 1200×630 card per section and language). */
export function getOgSpecs() {
  const specs: { slug: string; lang: 'en' | 'nl'; label: string; title: string; path: string }[] = []
  for (const [path, slug] of Object.entries(OG_IMAGE_SECTIONS)) {
    for (const locale of ['en', 'nl-BE'] as AppLocale[]) {
      const lang = locale === 'nl-BE' ? 'nl' : 'en'
      const m = getMessages(locale)
      const route = m.seo.routes[path as keyof typeof m.seo.routes] as { title: string } | undefined
      const title =
        slug === 'ai-talks'
          ? m.aiTalks.hero.title
          : slug === 'group-workshop'
            ? m.groupWorkshop.hero.title
            : slug === 'ai-masterclass'
              ? m.masterclass.hero.title
              : slug === 'ai-assistant'
                ? m.aiAssistant.hero.title
                : slug === 'ai-automations'
                  ? m.aiAutomations.hero.title
                  : slug === 'websites'
                    ? m.websites.hero.title
                    : route?.title ?? m.seo.tagline
      specs.push({ slug, lang, label: LABELS[slug]?.[lang] ?? slug, title, path: localizedPath(path, locale) })
    }
  }
  return specs
}
