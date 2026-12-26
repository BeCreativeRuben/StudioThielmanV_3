import type { InterestListContent } from './interestList.types'

export const groupWorkshopEn: InterestListContent = {
  shell: {
    brandTag: 'GROUP WORKSHOP',
    navCta: 'Register',
    backToTalks: 'AI talks & workshops',
  },
  hero: {
    eyebrow: 'Free AI group workshop · 10 January 2027',
    title: 'Hands-on AI workshop, in a group',
    nextLevel:
      'For people who already use AI and want to take it to the next level — practical, concrete, not a beginner intro.',
    pitch:
      'A practical group workshop where you work with AI yourself. No hype and no wall of slides: you do it, and you leave with things you can use straight away.',
  },
  event: {
    label: 'DETAILS',
    details: [
      { label: 'Date', value: 'Sunday 10 January 2027' },
      { label: 'Venue', value: 'TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerp (venue access 14:00–18:00)' },
      { label: 'Schedule', value: 'Workshop 14:00 – ~16:30, then networking until 17:45' },
      { label: 'Price', value: 'Free' },
      { label: 'Capacity', value: 'Max. 25 spots' },
    ],
    startDate: '2027-01-10T14:00:00+01:00',
    endDate: '2027-01-10T17:45:00+01:00',
    locationName: 'TheAntwerpPianist',
    locationStreet: 'Lijnwaadmarkt 3',
    locationPostalCode: '2000',
    locationLocality: 'Antwerp',
    isFree: true,
    maxCapacity: 25,
  },
  promise: {
    title: 'Register',
    text:
      'Sign up for Sunday 10 January 2027. You get a confirmation in your inbox. Ruben uses your answer about AI to make the workshop personal and concrete.',
    noSpam: 'Your email is only used for this workshop. No newsletter, no spam.',
  },
  learn: {
    label: 'WHAT YOU WILL DO',
    title: 'What you do in the workshop',
    items: [
      'Work hands-on with today’s AI tools (ChatGPT, Claude, Copilot and more)',
      'Write prompts that give better results, faster',
      'Build your own simple AI agent or automation',
      'Apply AI to your own work, studies or business',
    ],
  },
  audience: {
    label: 'FOR WHO',
    text:
      'For entrepreneurs, students, employees and makers who already use AI — and want the next practical step. This is not a beginner introduction.',
  },
  form: {
    title: 'Register for 10 January 2027',
    cliHint: '$ register --workshop',
    email: 'Email',
    firstName: 'First name',
    optional: '(optional)',
    role: 'I am',
    roleOptions: [
      { value: '', label: 'Choose…' },
      { value: 'entrepreneur', label: 'An entrepreneur' },
      { value: 'student', label: 'A student' },
      { value: 'employee', label: 'An employee' },
      { value: 'other', label: 'Other' },
    ],
    aiUse: 'What would you love to use AI for?',
    aiUseHint: 'Ruben uses your answer to personalise the workshop and keep it concrete.',
    aiUsePlaceholder: 'e.g. reply to client emails faster, create content, automate processes…',
    errorAiUse: 'Tell us briefly what you would love to use AI for (a few words minimum).',
    submit: 'Register me',
    submitting: 'Sending…',
    privacy: 'By signing up you agree to the',
    privacyLink: 'privacy policy',
    errorEmail: 'Enter a valid email address',
    errorSubmit: 'Something went wrong and you are not registered yet. Try again, or email',
    successTitle: 'You are registered.',
    successText:
      'See you on Sunday 10 January 2027 at TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerp. A confirmation is on its way to your inbox.',
  },
  talksLink: {
    text: 'For companies or schools:',
    cta: 'see tailored AI talks & workshops',
  },
  nextStepLink: {
    before: 'Want to go deeper — agents, MCP, APIs? Sign up for the ',
    cta: 'AI masterclass',
    after: '.',
    to: '/ai-masterclass',
  },
}
