import { homeEn } from './content/home.en'
import { howItWorksEn } from './content/howItWorks.en'
import { aboutEn } from './content/about.en'
import { contactEn } from './content/contact.en'
import { blogEn } from './content/blog.en'
import { portfolioEn } from './content/portfolio.en'
import { currentProjectsEn } from './content/currentProjects.en'
import { legalEn } from './content/legal.en'
import { hackersAndRaversEn } from './content/hackersAndRavers.en'
import { aiTalksEn } from './content/aiTalks.en'
import { groupWorkshopEn } from './content/groupWorkshop.en'
import { masterclassEn } from './content/masterclass.en'
import { reviewsEn } from './content/reviews.en'
import { aiAssistantEn } from './content/aiAssistant.en'
import { aiAutomationsEn } from './content/aiAutomations.en'
import { websitesEn } from './content/websites.en'

export const enMessages = {
  common: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      blog: 'Blog',
      howItWorks: 'How we work',
      about: 'About',
      reviews: 'Reviews',
      contact: 'Contact',
      workshops: 'Workshops',
      aiAssistant: 'AI assistant',
      aiAutomations: 'Automations',
      websites: 'Websites',
    },
    cta: {
      bookCall: 'Book a Call',
      clientPortal: 'Client portal',
      getQuote: 'Get a Quote',
      learnMore: 'Learn More',
      discoverMore: 'Discover More',
      getStarted: 'Get Started',
      contactUs: 'Contact Us',
      readMore: 'Read More',
      bookScan: 'Book your scan',
    },
    lang: {
      switchToNl: 'Nederlands (België)',
      switchToEn: 'English (International)',
      label: 'Language',
    },
    footer: {
      contactLabel: 'CONTACT US',
      contactUs: 'Contact Us',
      tagline: 'AI assistants and automations for SMEs — private, practical, in your systems.',
      quickLinks: 'Quick Links',
      aboutUs: 'About Us',
      services: 'Services',
      projects: 'Projects',
      socialMedia: 'Social Media',
      workshops: 'Workshops',
      aiTalks: 'AI Talks & Lectures',
      aiAssistant: 'Internal AI assistant',
      aiAutomations: 'AI automations',
      websites: 'Websites',
      copyright: '© {{year}} Studio Thielman. All rights reserved.',
      companyNumber: 'Company no.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookie Preferences',
    },
    cookie: {
      title: 'Cookies & tracking',
      description:
        'We use cookies for analytics and to improve your experience. You can accept or reject non-essential cookies.',
      accept: 'Accept all',
      reject: 'Reject all',
      privacyLink: 'Privacy Policy',
    },
    notFound: {
      title: 'Page not found',
      body: 'That page does not exist. Try the homepage, the AI assistant, or contact.',
      home: 'Home',
      aiAssistant: 'AI assistant',
      contact: 'Contact',
    },
    a11y: {
      toggleMenu: 'Toggle menu',
      logoAlt: 'Studio Thielman Logo',
      opensInNewTab: '(opens in new tab)',
    },
    brand: 'STUDIO THIELMAN',
    comingSoon: 'Coming Soon',
    caseStudy: 'Case Study',
    article: 'Article',
    progress: 'Progress',
    keyBenefit: 'Key Benefit',
    whatsIncluded: "What's Included:",
    contactDirectly: 'Contact directly →',
    pressEnter: 'Press Enter to send',
    projectImage: 'Project Image',
    blogImage: 'Blog Image',
  },
  seo: {
    siteName: 'Studio Thielman',
    tagline: 'AI assistants and automations for SMEs',
    defaultDescription:
      'Private internal AI assistants and custom automations for professional service SMEs. Book your scan with Studio Thielman.',
    routes: {
      '/': {
        title: 'AI assistants & automations for SMEs',
        description:
          'Private internal AI assistants and automations for SMEs. Knowledge stays in your firm. Book your scan.',
      },
      '/websites': {
        title: 'Websites with AI integrations',
        description:
          'Websites as a side offering: clear, fast sites with AI chat, smart intake and automated follow-up. Price on request.',
      },
      '/portfolio': {
        title: 'Portfolio & Case Studies',
        description:
          'Selected work by Studio Thielman: portals, platforms, and AI-related builds.',
      },
      '/blog': {
        title: 'Blog & Insights',
        description:
          'Articles on AI, automation, and online work for entrepreneurs and SMEs.',
      },
      '/current-projects': {
        title: 'Current Projects',
        description: 'See what Studio Thielman is building now — active client work and upcoming launches.',
      },
      '/how-it-works': {
        title: 'How It Works',
        description:
          'From scan to go-live: how Studio Thielman scopes, builds and supports AI assistants and automations.',
      },
      '/reviews': {
        title: 'Client Reviews',
        description:
          'Read what Studio Thielman clients say about our process and results.',
      },
      '/about': {
        title: 'About Us',
        description:
          'Studio Thielman — AI assistants and automations for SMEs, from Lokeren, Belgium.',
      },
      '/contact': {
        title: 'Contact',
        description: 'Book a scan or send a message about AI assistants, automations or a website.',
      },
      '/privacy': {
        title: 'Privacy Policy',
        description: 'How Studio Thielman collects, uses, and protects your personal data.',
      },
      '/terms': {
        title: 'Terms of Service',
        description: 'Terms and conditions for Studio Thielman website and service offerings.',
      },
      '/ai-talks': {
        title: 'AI workshops and talks',
        description:
          'Hands-on workshops from €500, 1:1 two days at €1,000 excl. VAT with homework before day 2, talks from €450. Free open group workshop on 10 January 2027.',
      },
      '/group-workshop': {
        title: 'Free AI group workshop 10 Jan 2027',
        description:
          'Free hands-on AI group workshop on 10 January 2027 at TheAntwerpPianist, Lijnwaadmarkt 3, 2000 Antwerp. For people who already use AI. Register now.',
      },
      '/ai-masterclass': {
        title: 'AI Masterclass: Join the Interest List',
        description:
          'AI masterclass interest list: agents, MCP, APIs and building with AI. One email when the date and location are set.',
      },
      '/ai-assistant': {
        title: 'Internal AI assistant for SMEs',
        description:
          'Private internal AI for accounting firms, law firms and insurance brokers. Scan €1,500, build €6,500, managed €750/month excl. VAT.',
      },
      '/ai-automations': {
        title: 'Custom AI automations for SMEs',
        description:
          'Workflows, integrations, intake and follow-up for professional service SMEs. Price after a scan.',
      },
    },
    structured: {
      areaServed: 'Worldwide',
      serviceDescription:
        'Studio Thielman builds private internal AI assistants and custom automations for professional service SMEs.',
    },
  },
  home: homeEn,
  websites: websitesEn,
  howItWorks: howItWorksEn,
  about: aboutEn,
  contact: contactEn,
  blog: blogEn,
  portfolio: portfolioEn,
  currentProjects: currentProjectsEn,
  legal: legalEn,
  hackersAndRavers: hackersAndRaversEn,
  aiTalks: aiTalksEn,
  groupWorkshop: groupWorkshopEn,
  masterclass: masterclassEn,
  reviews: reviewsEn,
  aiAssistant: aiAssistantEn,
  aiAutomations: aiAutomationsEn,
}
