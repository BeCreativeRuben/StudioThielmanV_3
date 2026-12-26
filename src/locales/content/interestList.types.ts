/** Shared shape for the standalone interest-list / registration pages (group workshop, AI masterclass). */
export interface InlineLink {
  before: string
  cta: string
  after: string
  to: string
}

export interface InterestListEventDetail {
  label: string
  value: string
}

export interface InterestListEvent {
  /** Short mono label above the details list (e.g. "PRAKTISCH"). */
  label: string
  details: InterestListEventDetail[]
  /** ISO start/end for schema.org Event (optional; used when confirmed). */
  startDate?: string
  endDate?: string
  locationName?: string
  locationStreet?: string
  locationPostalCode?: string
  locationLocality?: string
  isFree?: boolean
  maxCapacity?: number
}

export interface InterestListContent {
  shell: { brandTag: string; navCta: string; backToTalks: string }
  hero: { eyebrow: string; title: string; nextLevel?: string; pitch: string }
  /** Confirmed event facts (date, venue, schedule, price, capacity). */
  event?: InterestListEvent
  promise: { title: string; text: string; noSpam: string }
  learn: { label: string; title: string; items: string[] }
  audience: { label: string; text: string }
  form: {
    title: string
    /** Terminal-style chrome above the form (e.g. "$ register --workshop"). */
    cliHint?: string
    email: string
    firstName: string
    optional: string
    role: string
    roleOptions: { value: string; label: string }[]
    /** Optional "what would you love to use AI for?" field (group workshop registration). */
    aiUse?: string
    aiUseHint?: string
    aiUsePlaceholder?: string
    errorAiUse?: string
    submit: string
    submitting: string
    privacy: string
    privacyLink: string
    errorEmail: string
    errorSubmit: string
    successTitle: string
    successText: string
  }
  talksLink: { text: string; cta: string }
  /** Line directly below the talks link (e.g. group workshop → masterclass). */
  nextStepLink?: InlineLink
  /** Small, subtle link (e.g. masterclass → group workshop). */
  backLink?: { text: string; cta: string; to: string }
}
