import { homeNl } from './content/home.nl-BE'
import { howItWorksNl } from './content/howItWorks.nl-BE'
import { aboutNl } from './content/about.nl-BE'
import { contactNl } from './content/contact.nl-BE'
import { blogNl } from './content/blog.nl-BE'
import { portfolioNl } from './content/portfolio.nl-BE'
import { currentProjectsNl } from './content/currentProjects.nl-BE'
import { legalNl } from './content/legal.nl-BE'
import { hackersAndRaversNl } from './content/hackersAndRavers.nl-BE'
import { aiTalksNl } from './content/aiTalks.nl-BE'
import { groupWorkshopNl } from './content/groupWorkshop.nl-BE'
import { masterclassNl } from './content/masterclass.nl-BE'
import { reviewsNl } from './content/reviews.nl-BE'
import { aiAssistantNl } from './content/aiAssistant.nl-BE'
import { aiAutomationsNl } from './content/aiAutomations.nl-BE'
import { websitesNl } from './content/websites.nl-BE'

export const nlBEMessages = {
  common: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      blog: 'Blog',
      howItWorks: 'Werkwijze',
      about: 'Over ons',
      reviews: 'Reviews',
      contact: 'Contact',
      workshops: 'Workshops',
      aiAssistant: 'AI-assistent',
      aiAutomations: 'Automatisaties',
      websites: 'Websites',
    },
    cta: {
      bookCall: 'Plan een gesprek',
      clientPortal: 'Klantenportaal',
      getQuote: 'Offerte aanvragen',
      learnMore: 'Meer info',
      discoverMore: 'Ontdek meer',
      getStarted: 'Start nu',
      contactUs: 'Contacteer ons',
      readMore: 'Lees meer',
      bookScan: 'Boek je scan',
    },
    lang: {
      switchToNl: 'Nederlands (België)',
      switchToEn: 'English (International)',
      label: 'Taal',
    },
    footer: {
      contactLabel: 'CONTACT',
      contactUs: 'Contacteer ons',
      tagline: "AI-assistenten en automatisaties voor kmo's — privé, praktisch, in je systemen.",
      quickLinks: 'Snelle links',
      aboutUs: 'Over ons',
      services: 'Diensten',
      projects: 'Projecten',
      socialMedia: 'Social media',
      workshops: 'Workshops',
      aiTalks: 'AI-lezingen',
      aiAssistant: 'Interne AI-assistent',
      aiAutomations: 'AI-automatisaties',
      websites: 'Websites',
      copyright: '© {{year}} Studio Thielman. Alle rechten voorbehouden.',
      companyNumber: 'KBO',
      privacy: 'Privacybeleid',
      terms: 'Algemene voorwaarden',
      cookies: 'Cookievoorkeuren',
    },
    cookie: {
      title: 'Cookies & tracking',
      description:
        'We gebruiken cookies voor analytics en om je ervaring te verbeteren. Je kan niet-essentiële cookies accepteren of weigeren.',
      accept: 'Alles accepteren',
      reject: 'Alles weigeren',
      privacyLink: 'Privacybeleid',
    },
    notFound: {
      title: 'Pagina niet gevonden',
      body: 'Die pagina bestaat niet. Ga naar home, de AI-assistent of contact.',
      home: 'Home',
      aiAssistant: 'AI-assistent',
      contact: 'Contact',
    },
    a11y: {
      toggleMenu: 'Menu openen',
      logoAlt: 'Studio Thielman logo',
      opensInNewTab: '(opent in nieuw venster)',
    },
    brand: 'STUDIO THIELMAN',
    comingSoon: 'Binnenkort',
    caseStudy: 'Case study',
    article: 'Artikel',
    progress: 'Voortgang',
    keyBenefit: 'Belangrijkste voordeel',
    whatsIncluded: 'Inbegrepen:',
    contactDirectly: 'Direct contact →',
    pressEnter: 'Druk Enter om te versturen',
    projectImage: 'Projectafbeelding',
    blogImage: 'Blogafbeelding',
  },
  seo: {
    siteName: 'Studio Thielman',
    tagline: "AI-assistenten en automatisaties voor kmo's",
    defaultDescription:
      "Privé interne AI-assistenten en automatisaties op maat voor dienstverlenende kmo's. Boek je scan bij Studio Thielman.",
    routes: {
      '/': {
        title: "AI-assistenten & automatisaties voor kmo's",
        description:
          "Privé interne AI-assistenten en automatisaties voor kmo's. Kennis blijft in je kantoor. Boek je scan.",
      },
      '/websites': {
        title: 'Websites met AI-integraties',
        description:
          'Websites als bijzaak: heldere, snelle sites met AI-chat, slimme intake en automatische opvolging. Prijs op aanvraag.',
      },
      '/portfolio': {
        title: 'Portfolio & cases',
        description:
          'Geselecteerd werk van Studio Thielman: portalen, platformen en AI-gerelateerde builds.',
      },
      '/blog': {
        title: 'Blog & inzichten',
        description:
          'Praktische artikelen over AI, automatisatie en online werken voor Belgische ondernemers.',
      },
      '/current-projects': {
        title: 'Lopende projecten',
        description: 'Wat we nu bouwen — actieve klantprojecten en aankomende launches.',
      },
      '/how-it-works': {
        title: 'Onze werkwijze',
        description:
          'Van scan tot livegang: hoe Studio Thielman AI-assistenten en automatisaties afbakent, bouwt en ondersteunt.',
      },
      '/reviews': {
        title: 'Klantreviews',
        description:
          'Lees wat klanten van Studio Thielman zeggen over onze aanpak en resultaten.',
      },
      '/about': {
        title: 'Over ons',
        description:
          "Studio Thielman — AI-assistenten en automatisaties voor kmo's, vanuit Lokeren.",
      },
      '/contact': {
        title: 'Contact',
        description: 'Boek een scan of stuur een bericht over AI-assistenten, automatisaties of een website.',
      },
      '/privacy': {
        title: 'Privacybeleid',
        description: 'Hoe Studio Thielman je persoonsgegevens verzamelt, gebruikt en beschermt.',
      },
      '/terms': {
        title: 'Algemene voorwaarden',
        description: 'Voorwaarden voor het gebruik van de website en diensten van Studio Thielman.',
      },
      '/ai-talks': {
        title: 'AI-lezing voor bedrijven',
        description:
          'AI-workshops en lezingen: hands-on vanaf €500, 1:1 €1.000 excl. btw met huiswerk vóór dag 2, keynotes vanaf €450. Gratis open groepsworkshop op 10 januari 2027.',
      },
      '/group-workshop': {
        title: 'Gratis AI-groepsworkshop 10 jan 2027',
        description:
          'Gratis hands-on AI-groepsworkshop op 10 januari 2027 bij TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerpen. Voor wie al met AI werkt. Schrijf je in.',
      },
      '/ai-masterclass': {
        title: 'Masterclass AI: schrijf je in op de interesselijst',
        description:
          'Masterclass AI: agents, MCP, API’s en bouwen met AI. Eén mail zodra datum en locatie vastliggen.',
      },
      '/ai-assistant': {
        title: "Interne AI-assistent voor kmo's",
        description:
          'Privé interne AI voor boekhoudkantoren, advocaten en verzekeringsmakelaars. Scan €1.500, bouw €6.500, beheer €750/maand excl. btw.',
      },
      '/ai-automations': {
        title: "AI-automatisaties op maat voor kmo's",
        description:
          'Workflows, koppelingen, intake en opvolging voor dienstverlenende kmo’s. Prijs na een scan.',
      },
    },
    structured: {
      areaServed: 'België',
      serviceDescription:
        "Studio Thielman bouwt privé interne AI-assistenten en automatisaties op maat voor dienstverlenende kmo's.",
    },
  },
  home: homeNl,
  websites: websitesNl,
  howItWorks: howItWorksNl,
  about: aboutNl,
  contact: contactNl,
  blog: blogNl,
  portfolio: portfolioNl,
  currentProjects: currentProjectsNl,
  legal: legalNl,
  hackersAndRavers: hackersAndRaversNl,
  aiTalks: aiTalksNl,
  groupWorkshop: groupWorkshopNl,
  masterclass: masterclassNl,
  reviews: reviewsNl,
  aiAssistant: aiAssistantNl,
  aiAutomations: aiAutomationsNl,
}
