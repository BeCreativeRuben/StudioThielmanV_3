import { EMAIL_BRAND, emailCallout, emailFieldTable, emailParagraph, escapeHtml, wrapEmailLayout } from './emailBrand.js'

/** Interest-list / registration signup: group AI workshop ('group-workshop-waitlist') or AI masterclass ('masterclass-waitlist'). */
export type InterestListKind = 'group-workshop' | 'masterclass'

export const INTEREST_LIST_SOURCES: Record<string, InterestListKind> = {
  'group-workshop-waitlist': 'group-workshop',
  'masterclass-waitlist': 'masterclass',
}

const PATHS: Record<InterestListKind, { nl: string; en: string }> = {
  'group-workshop': { nl: '/nl/groepsworkshop', en: '/group-workshop' },
  masterclass: { nl: '/nl/masterclass-ai', en: '/ai-masterclass' },
}

export interface GroupWorkshopSignup {
  kind: InterestListKind
  email: string
  firstName: string
  roleLabel: string
  /** What they would love to use AI for (group workshop registration). */
  aiUse: string
  language: 'nl-BE' | 'en'
  pageUrl: string
}

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max) : '')

export function parseGroupWorkshopSignup(raw: unknown, email: string, kind: InterestListKind = 'group-workshop'): GroupWorkshopSignup {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const language = r.language === 'en' ? 'en' : 'nl-BE'
  const pageUrl = clip(r.pageUrl, 300)
  return {
    kind,
    email,
    firstName: clip(r.firstName, 80),
    roleLabel: clip(r.roleLabel, 60),
    aiUse: clip(r.aiUse, 500),
    language,
    pageUrl: /^https:\/\/([a-z0-9-]+\.)*(studiothielman\.com|vercel\.app)\//i.test(pageUrl)
      ? pageUrl
      : `${EMAIL_BRAND.siteUrl}${language === 'en' ? PATHS[kind].en : PATHS[kind].nl}`,
  }
}

/** Short notification to Studio Thielman (Dutch). */
const NOTIFY = {
  'group-workshop': {
    list: 'inschrijving groepsworkshop',
    badge: 'Inschrijving groepsworkshop',
    intro:
      'Er schreef iemand in voor de gratis AI-groepsworkshop op zondag 10 januari 2027 (TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerpen). Je vindt alle inschrijvingen in admin (filter: Groepsworkshop inschrijving).',
    roleLabel: 'Ik ben',
    promiseNote:
      'Beloofd aan de inschrijver: bevestiging van de workshop op 10 januari 2027, verder niets. Niet toevoegen aan een nieuwsbrief.',
  },
  masterclass: {
    list: 'interesselijst masterclass AI',
    badge: 'Interesselijst masterclass AI',
    intro: 'Er schreef iemand in op de interesselijst voor de masterclass AI. Je vindt alle inschrijvingen in admin (filter: Masterclass AI interesselijst).',
    roleLabel: 'Ik gebruik AI',
    promiseNote:
      'Beloofd aan de inschrijver: één mail zodra datum en locatie vastliggen, verder niets. Niet toevoegen aan een nieuwsbrief.',
  },
} as const

export function getGroupWorkshopNotificationTemplate(d: GroupWorkshopSignup, submittedAt: string, isTest = false) {
  const n = NOTIFY[d.kind]
  const subject = `${isTest ? '[TEST] ' : ''}Nieuwe ${n.list}: ${d.email}`
  const rows = [
    { label: 'E-mail', value: d.email },
    { label: 'Voornaam', value: d.firstName || '—' },
    { label: n.roleLabel, value: d.roleLabel || '—' },
    ...(d.kind === 'group-workshop' ? [{ label: 'Waarvoor AI', value: d.aiUse || '—' }] : []),
    { label: 'Taal', value: d.language === 'en' ? 'Engels' : 'Nederlands' },
    { label: 'Pagina', value: d.pageUrl },
    { label: 'Ontvangen', value: submittedAt },
  ]
  const html = wrapEmailLayout({
    title: subject,
    lang: 'nl-BE',
    preheader: `${d.email}${d.roleLabel ? ` · ${d.roleLabel}` : ''}`,
    badge: isTest ? `TEST · ${n.badge}` : n.badge,
    heading: 'Nieuwe inschrijving',
    subheading: d.email,
    bodyHtml: [
      emailParagraph(n.intro),
      emailFieldTable(rows),
      emailParagraph(`<span style="font-size:13px;color:#666666;">${n.promiseNote}</span>`, { marginBottom: '0' }),
    ].join(''),
    showLogo: true,
    tagline: 'AI-lezingen & workshops',
    footerCta: { label: 'Open de pagina', href: `${EMAIL_BRAND.siteUrl}${PATHS[d.kind].nl}` },
  })
  const text = [subject, '', ...rows.map((r) => `${r.label}: ${r.value}`)].join('\n')
  return { subject, html, text }
}

const COPY_GW = {
  'nl-BE': {
    subject: 'Je bent ingeschreven voor de AI-groepsworkshop — 10 januari 2027',
    badge: 'Ingeschreven',
    hi: (n: string) => (n ? `Hoi ${n},` : 'Hoi,'),
    heading: 'Je bent ingeschreven',
    thanks: 'Bedankt voor je inschrijving voor de hands-on AI-groepsworkshop.',
    promiseTitle: 'De details',
    promise:
      '<strong>Zondag 10 januari 2027</strong> · TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerpen<br>Workshop <strong>14:00 – ~16:30</strong>, daarna netwerken tot <strong>17:45</strong> (toegang 14:00–18:00).<br>Gratis · max. 25 plaatsen.<br><br>Je e-mail wordt alleen hiervoor gebruikt: geen nieuwsbrief, geen spam.',
    out: 'Toch niet meer kunnen? Antwoord gewoon op deze mail en ik haal je van de lijst.',
    role: 'Studio Thielman · AI-lezingen & workshops',
    tagline: 'AI-lezingen & workshops uit Lokeren',
    footer: 'Bekijk de groepsworkshop',
    path: '/nl/groepsworkshop',
  },
  en: {
    subject: 'You are registered for the group AI workshop — 10 January 2027',
    badge: 'Registered',
    hi: (n: string) => (n ? `Hi ${n},` : 'Hi,'),
    heading: 'You are registered',
    thanks: 'Thanks for registering for the hands-on group AI workshop.',
    promiseTitle: 'The details',
    promise:
      '<strong>Sunday 10 January 2027</strong> · TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerp<br>Workshop <strong>14:00 – ~16:30</strong>, then networking until <strong>17:45</strong> (venue access 14:00–18:00).<br>Free · max. 25 spots.<br><br>Your email is only used for this: no newsletter, no spam.',
    out: 'Can’t make it after all? Just reply to this email and I will take you off the list.',
    role: 'Studio Thielman · AI talks & workshops',
    tagline: 'AI talks & workshops from Belgium',
    footer: 'View the group workshop',
    path: '/group-workshop',
  },
} as const

const COPY_MC = {
  'nl-BE': {
    subject: 'Je staat op de interesselijst voor de masterclass AI',
    badge: 'Ingeschreven',
    hi: (n: string) => (n ? `Hoi ${n},` : 'Hoi,'),
    heading: 'Je staat op de lijst',
    thanks: 'Bedankt voor je interesse in de masterclass AI. Die gaat door op dezelfde dag als de groepsworkshop (10 januari 2027).',
    promiseTitle: 'Wat nu?',
    promise:
      'Zodra er genoeg inschrijvingen zijn en de details vastliggen, krijg je <strong>één mail</strong> met alle info. Je e-mail wordt alleen hiervoor gebruikt: geen nieuwsbrief, geen spam.',
    out: 'Toch geen interesse meer? Antwoord gewoon op deze mail en ik haal je van de lijst.',
    role: 'Studio Thielman · AI-lezingen & workshops',
    tagline: 'AI-lezingen & workshops uit Lokeren',
    footer: 'Bekijk de masterclass',
    path: '/nl/masterclass-ai',
  },
  en: {
    subject: 'You are on the interest list for the AI masterclass',
    badge: 'Signed up',
    hi: (n: string) => (n ? `Hi ${n},` : 'Hi,'),
    heading: 'You are on the list',
    thanks: 'Thanks for your interest in the AI masterclass. It takes place on the same day as the group workshop (10 January 2027).',
    promiseTitle: 'What happens next?',
    promise:
      'As soon as there are enough sign-ups and the details are fixed, you get <strong>one email</strong> with all the info. Your email is only used for this: no newsletter, no spam.',
    out: 'Changed your mind? Just reply to this email and I will take you off the list.',
    role: 'Studio Thielman · AI talks & workshops',
    tagline: 'AI talks & workshops from Belgium',
    footer: 'View the masterclass',
    path: '/ai-masterclass',
  },
} as const

const COPY = { 'group-workshop': COPY_GW, masterclass: COPY_MC } as const

/** Single short confirmation to the signer, in their page language. */
export function getGroupWorkshopConfirmationTemplate(d: GroupWorkshopSignup, isTest = false) {
  const c = COPY[d.kind][d.language]
  const subject = `${isTest ? '[TEST] ' : ''}${c.subject}`
  const html = wrapEmailLayout({
    title: subject,
    lang: d.language,
    preheader: c.promise.replace(/<[^>]+>/g, ''),
    badge: c.badge,
    heading: c.heading,
    subheading: c.thanks,
    bodyHtml: [
      emailParagraph(`<strong>${escapeHtml(c.hi(d.firstName))}</strong>`, { marginBottom: '12px' }),
      emailParagraph(escapeHtml(c.thanks)),
      emailCallout(c.promiseTitle, c.promise),
      emailParagraph(escapeHtml(c.out), { marginBottom: '24px' }),
      emailParagraph(`<strong>Ruben Thielman</strong><br><span style="color:#666666;font-size:14px;">${escapeHtml(c.role)}</span>`, { marginBottom: '0' }),
    ].join(''),
    showLogo: true,
    tagline: c.tagline,
    footerCta: { label: c.footer, href: `${EMAIL_BRAND.siteUrl}${c.path}` },
  })
  const text = [c.hi(d.firstName), '', c.thanks, '', `${c.promiseTitle} ${c.promise.replace(/<[^>]+>/g, '')}`, '', c.out, '', 'Ruben Thielman', c.role].join('\n')
  return { subject, html, text }
}
