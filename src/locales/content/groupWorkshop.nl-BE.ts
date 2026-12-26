import type { InterestListContent } from './interestList.types'

export const groupWorkshopNl: InterestListContent = {
  shell: {
    brandTag: 'GROEPSWORKSHOP',
    navCta: 'Inschrijven',
    backToTalks: 'AI-lezingen & workshops',
  },
  hero: {
    eyebrow: 'Gratis AI-groepsworkshop · 10 januari 2027',
    title: 'Hands-on AI-workshop in groep',
    nextLevel:
      'Voor mensen die al met AI werken en de volgende stap willen zetten — praktisch, concreet, geen basisintroductie.',
    pitch:
      'Een praktische workshop in groep waarin je zelf met AI aan de slag gaat. Geen hype en geen slides vol theorie: je doet het zelf en neemt meteen bruikbare dingen mee.',
  },
  event: {
    label: 'PRAKTISCH',
    details: [
      { label: 'Datum', value: 'Zondag 10 januari 2027' },
      { label: 'Locatie', value: 'TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerpen (toegang 14:00–18:00)' },
      { label: 'Programma', value: 'Workshop 14:00 – ~16:30, daarna netwerken tot 17:45' },
      { label: 'Prijs', value: 'Gratis' },
      { label: 'Plaatsen', value: 'Max. 25 plaatsen' },
    ],
    startDate: '2027-01-10T14:00:00+01:00',
    endDate: '2027-01-10T17:45:00+01:00',
    locationName: 'TheAntwerpPianist',
    locationStreet: 'Lijnwaadmarkt 3',
    locationPostalCode: '2000',
    locationLocality: 'Antwerpen',
    isFree: true,
    maxCapacity: 25,
  },
  promise: {
    title: 'Inschrijven',
    text:
      'Schrijf je in voor zondag 10 januari 2027. Je krijgt een bevestiging in je inbox. Ruben gebruikt je antwoord over AI om de workshop persoonlijk en concreet te maken.',
    noSpam: 'Je e-mail wordt alleen voor deze workshop gebruikt, geen nieuwsbrief, geen spam.',
  },
  learn: {
    label: 'WAT JE DOET',
    title: 'Wat je doet in de workshop',
    items: [
      'Hands-on werken met de AI-tools van vandaag (ChatGPT, Claude, Copilot en co)',
      'Prompts schrijven die sneller betere resultaten geven',
      'Je eigen eenvoudige AI-agent of automatisering bouwen',
      'AI toepassen op je eigen werk, studie of zaak',
    ],
  },
  audience: {
    label: 'VOOR WIE',
    text:
      'Voor ondernemers, studenten, werknemers en makers die AI al gebruiken — en die de volgende, praktische stap willen zetten. Dit is geen basisintroductie.',
  },
  form: {
    title: 'Schrijf je in voor 10 januari 2027',
    cliHint: '$ register --workshop',
    email: 'E-mail',
    firstName: 'Voornaam',
    optional: '(optioneel)',
    role: 'Ik ben',
    roleOptions: [
      { value: '', label: 'Kies…' },
      { value: 'entrepreneur', label: 'Ondernemer' },
      { value: 'student', label: 'Student' },
      { value: 'employee', label: 'Werknemer' },
      { value: 'other', label: 'Andere' },
    ],
    aiUse: 'Waarvoor zou je AI het liefst willen inzetten?',
    aiUseHint: 'Ruben gebruikt je antwoord om de workshop persoonlijk en concreet te maken.',
    aiUsePlaceholder: 'Bijv. klantmails sneller beantwoorden, content maken, processen automatiseren…',
    errorAiUse: 'Vertel kort waarvoor je AI wilt inzetten (min. een paar woorden).',
    submit: 'Schrijf me in',
    submitting: 'Verzenden…',
    privacy: 'Door je in te schrijven ga je akkoord met de',
    privacyLink: 'privacyverklaring',
    errorEmail: 'Vul een geldig e-mailadres in',
    errorSubmit: 'Er ging iets mis en je bent nog niet ingeschreven. Probeer opnieuw, of mail naar',
    successTitle: 'Je bent ingeschreven.',
    successText:
      'Tot zondag 10 januari 2027 bij TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerpen. Er is een bevestiging onderweg naar je inbox.',
  },
  talksLink: {
    text: 'Voor bedrijven of scholen:',
    cta: 'bekijk AI-lezingen & workshops op maat',
  },
  nextStepLink: {
    before: 'Wil je nog dieper — agents, MCP, API’s? Schrijf je in voor de ',
    cta: 'masterclass AI',
    after: '.',
    to: '/ai-masterclass',
  },
}
