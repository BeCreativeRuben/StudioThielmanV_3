import type { howItWorksEn } from './howItWorks.en'

export const howItWorksNl: typeof howItWorksEn = {
  hero: {
    label: 'WERKWIJZE',
    title: 'Van scan tot livegang',
    subtitle: 'Een helder proces voor AI-assistenten en automatisaties — en voor een website als je die nodig hebt.',
  },
  processSection: {
    label: 'HET PROCES',
    title: 'Vier stappen',
    subtitle: 'Praktisch: systemen begrijpen, vast voorstel, bouwen, beheren.',
  },
  steps: [
    {
      title: 'Scan',
      description:
        'We bekijken je documenten, tools en knelpunten — met toegang waar nodig. Je krijgt een analyse en een vast voorstel.',
    },
    {
      title: 'Voorstel',
      description:
        'Duidelijke scope: assistent, automatisaties, website, of een mix. Prijzen staan vast in het voorstel. Geen pakkettheater.',
    },
    {
      title: 'Bouw',
      description:
        'We configureren, koppelen en leiden op. Voor de interne AI-assistent: tot drie standaardkoppelingen en opleiding voor het team.',
    },
    {
      title: 'Beheer',
      description:
        'Monitoring, updates en support. Voor de assistent: beheer met Nexora, persoonlijke reactie op werkdagen.',
    },
  ],
  timelineSection: {
    label: 'TIMING',
    title: 'Typische doorlooptijden',
    subtitle: 'Indicatief. Je voorstel bevestigt de kalender.',
    mostPopular: 'Kernproduct',
  },
  timelines: [
    { package: 'Scan', duration: 'Binnen 1 week', description: 'Ca. 2 dagen werk; oplevering binnen een week' },
    {
      package: 'Bouw AI-assistent',
      duration: 'Binnen 4 weken',
      description: 'Livegang na bouw, opleiding inbegrepen',
      highlighted: true,
    },
    { package: 'Automatisaties / website', duration: 'Na scan', description: 'Begroot in het voorstel — geen verzonnen pakketdagen' },
  ],
  faqSection: {
    label: 'FAQ',
    title: 'Veelgestelde vragen',
    subtitle: 'Korte antwoorden. Details staan op de aanbodpagina’s.',
  },
  faqs: [
    {
      question: 'Waar starten we?',
      answer: 'Met een scan. Je krijgt een concreet voorstel zonder verplichting tot vervolg. Boek via Cal.com op deze site.',
    },
    {
      question: 'Zijn klantgegevens veilig?',
      answer:
        'De interne AI-assistent draait standaard lokaal (of op een privé EU-server). Publieke AI-tools zijn geen dump voor dossiers onder beroepsgeheim.',
    },
    {
      question: 'Bouwen jullie nog websites?',
      answer: 'Ja, als bijzaak — met AI-chat, slimme intake en opvolging waar dat helpt. Prijs op aanvraag.',
    },
    {
      question: 'En workshops?',
      answer: 'Hands-on workshops en lezingen blijven beschikbaar als instap. Zie AI-lezingen & workshops.',
    },
  ],
  cta: {
    title: 'Klaar voor een scan?',
    subtitle: 'Boek een gesprek en we brengen in kaart waar je tijd wint.',
    button: 'Boek je scan',
  },
}
