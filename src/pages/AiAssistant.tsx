import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import BookCallLink from '../components/BookCallLink'
import Button from '../components/Button'
import Card from '../components/Card'
import { useLocale } from '../i18n/LocaleProvider'
import { BUSINESS, SITE_NAME, SITE_URL } from '../seo/site'

/** /ai-assistant (EN) and /nl/ai-assistent — main-site offer page for the internal AI assistant. */
export default function AiAssistant() {
  const { locale, messages, localizedPath } = useLocale()
  const a = messages.aiAssistant
  const pageUrl = `${SITE_URL}${localizedPath('/ai-assistant')}`
  const inLanguage = locale === 'nl-BE' ? 'nl-BE' : 'en'
  const orgId = `${SITE_URL}/#organization`
  const serviceId = `${pageUrl}#service`

  const graphLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: a.seo.serviceName,
        description: a.seo.serviceDescription,
        inLanguage,
        isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME },
        about: { '@id': serviceId },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': serviceId },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: a.seo.breadcrumbHome, item: `${SITE_URL}${localizedPath('/')}` },
          { '@type': 'ListItem', position: 2, name: a.seo.breadcrumbPage, item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': serviceId,
        name: a.seo.serviceName,
        serviceType: a.seo.serviceType,
        description: a.seo.serviceDescription,
        url: pageUrl,
        provider: { '@id': orgId },
        brand: { '@id': orgId },
        availableLanguage: ['nl', 'en'],
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Vlaanderen' },
          { '@type': 'Country', name: 'België' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: a.investment.title,
          itemListElement: a.investment.steps.map((step) => ({
            '@type': 'Offer',
            name: step.name,
            description: step.body,
            priceCurrency: 'EUR',
            price: step.priceAmount,
            seller: { '@id': orgId },
          })),
        },
      },
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_NAME,
        url: SITE_URL,
        email: BUSINESS.email,
        telephone: BUSINESS.phone,
      },
    ],
  }

  return (
    <div>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(graphLd)}</script>
      </Helmet>

      <section className="py-20 md:py-32 relative overflow-hidden -mt-20 pt-20">
        <motion.div
          className="absolute left-0 right-0 w-full bg-gray-900"
          style={{ top: '-80px', bottom: 0, height: 'calc(100% + 80px)', minHeight: 'calc(100vh + 80px)' }}
        />
        <motion.div
          className="absolute left-0 right-0 w-full bg-gradient-to-b from-black/40 to-black/60"
          style={{ top: '-80px', bottom: 0, height: 'calc(100% + 80px)', minHeight: 'calc(100vh + 80px)' }}
        />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-sm text-white/80 uppercase tracking-wider mb-4">{a.hero.label}</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{a.hero.title}</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">{a.hero.subtitle}</p>
          <BookCallLink notes={a.cta.bookingNote} metadata={{ source: 'ai-assistant' }}>
            <Button variant="cta" size="lg">
              {a.cta.book}
            </Button>
          </BookCallLink>
        </motion.div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{a.problem.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">{a.problem.title}</h2>
            <p className="text-body-lg text-text-primary leading-relaxed">{a.problem.body}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{a.offer.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{a.offer.title}</h2>
            <p className="text-body-lg text-text-primary max-w-3xl mx-auto">{a.offer.intro}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {a.offer.items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <Card className="h-full">
                  <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-body text-text-primary leading-relaxed">{item.body}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{a.investment.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{a.investment.title}</h2>
            <p className="text-body-lg text-text-primary max-w-2xl mx-auto">{a.investment.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {a.investment.steps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <h3 className="text-3xl font-bold text-primary mb-2">{step.name}</h3>
                  <div className="mb-4">
                    <div className="text-4xl font-bold text-primary">{step.price}</div>
                    {step.note ? <div className="text-body-sm text-text-secondary mt-1">{step.note}</div> : null}
                    <div className="text-body-sm text-text-secondary mt-1">{a.investment.exclVat}</div>
                  </div>
                  <p className="text-body text-text-primary leading-relaxed flex-grow">{step.body}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{a.terms.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{a.terms.title}</h2>
          </motion.div>
          <div className="space-y-8">
            {a.terms.items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-body text-text-primary leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{a.practice.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">{a.practice.title}</h2>
            <p className="text-body-lg text-text-primary leading-relaxed">{a.practice.body}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{a.cta.title}</h2>
          <p className="text-xl text-white/90 mb-8">{a.cta.subtitle}</p>
          <BookCallLink notes={a.cta.bookingNote} metadata={{ source: 'ai-assistant' }}>
            <Button variant="secondary" size="lg">
              {a.cta.book}
            </Button>
          </BookCallLink>
          <div className="mt-8 text-white/80 space-y-2">
            <p>
              <a href={`mailto:${a.cta.email}`} className="hover:text-white transition-colors underline">
                {a.cta.email}
              </a>
            </p>
            <p>
              <a href={a.cta.phoneHref} className="hover:text-white transition-colors underline">
                {a.cta.phone}
              </a>
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
