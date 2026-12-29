import { motion } from 'framer-motion'
import BookCallLink from '../components/BookCallLink'
import Button from '../components/Button'
import Card from '../components/Card'
import LocalizedLink from '../i18n/LocalizedLink'
import { useLocale } from '../i18n/LocaleProvider'

/** /websites — demoted website offer (price on request). Replaces /packages. */
export default function Websites() {
  const { messages } = useLocale()
  const w = messages.websites

  return (
    <div>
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
          <div className="text-sm text-white/80 uppercase tracking-wider mb-4">{w.hero.label}</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{w.hero.title}</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">{w.hero.subtitle}</p>
        </motion.div>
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
            <div className="text-sm text-text-secondary uppercase tracking-wider mb-4">{w.overview.label}</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{w.overview.title}</h2>
            <p className="text-body-lg text-text-primary max-w-2xl mx-auto">{w.overview.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {w.features.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{w.note.title}</h2>
            <p className="text-body-lg text-text-primary mb-8">{w.note.body}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LocalizedLink to="/ai-assistant">
                <Button variant="outline" size="md">
                  {w.note.assistantCta}
                </Button>
              </LocalizedLink>
              <LocalizedLink to="/ai-automations">
                <Button variant="outline" size="md">
                  {w.note.automationsCta}
                </Button>
              </LocalizedLink>
            </div>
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{w.cta.title}</h2>
          <p className="text-xl text-white/90 mb-8">{w.cta.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <LocalizedLink to="/contact#contact-form">
              <Button variant="secondary" size="lg">
                {w.cta.contact}
              </Button>
            </LocalizedLink>
            <BookCallLink notes={w.cta.bookingNote} metadata={{ source: 'websites' }}>
              <Button variant="cta" size="lg">
                {w.cta.book}
              </Button>
            </BookCallLink>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
