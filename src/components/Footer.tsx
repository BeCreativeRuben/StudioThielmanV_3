import { useLocale } from '../i18n/LocaleProvider'
import LocalizedLink from '../i18n/LocalizedLink'
import { BUSINESS } from '../seo/site'
import NewTabLocalizedLink from './NewTabLocalizedLink'

export default function Footer() {
  const { t } = useLocale()

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event('st:open-cookie-preferences'))
  }

  const year = new Date().getFullYear()
  const copyright = t('common.footer.copyright').replace('{{year}}', String(year))

  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="text-sm text-white/60 uppercase tracking-wider mb-4">{t('common.footer.contactLabel')}</div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 max-w-2xl">{t('common.footer.tagline')}</h3>
          <LocalizedLink to="/contact#contact-form">
            <button type="button" className="text-white font-semibold underline hover:no-underline transition-all hover:text-white/80">
              {t('common.footer.contactUs')}
            </button>
          </LocalizedLink>
          <div className="mt-4 text-body-sm text-white/70 space-y-1">
            <p>
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-white transition-colors">
                {BUSINESS.email}
              </a>
            </p>
            <p>
              {BUSINESS.address.street}, {BUSINESS.address.postalCode} {BUSINESS.address.locality}
            </p>
            <p>
              {t('common.footer.companyNumber')} {BUSINESS.enterpriseNumber}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="text-h4 text-white font-semibold mb-4">{t('common.footer.quickLinks')}</h4>
            <ul className="space-y-3">
              <li>
                <LocalizedLink to="/about" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.aboutUs')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/reviews" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.nav.reviews')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/packages" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.services')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/portfolio" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.projects')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/blog" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.nav.blog')}
                </LocalizedLink>
              </li>
              <li>
                <a
                  href={BUSINESS.clientPortalLogin}
                  target="_blank"
                  rel="noopener"
                  aria-label={t('common.cta.clientPortal')}
                  className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors"
                >
                  {t('common.cta.clientPortal')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-h4 text-white font-semibold mb-4">{t('common.footer.services')}</h4>
            <ul className="space-y-3">
              <li>
                <LocalizedLink to="/#service-custom-web" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.customWeb')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/#service-branding" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.branding')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/#service-seo" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.seo')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/#service-ecommerce" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.ecommerce')}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/ai-assistant" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.aiAssistant')}
                </LocalizedLink>
              </li>
              <li>
                <NewTabLocalizedLink to="/ai-talks" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.workshops')}
                </NewTabLocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/ai-talks" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  {t('common.footer.aiTalks')}
                </LocalizedLink>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-h4 text-white font-semibold mb-4">{t('common.footer.socialMedia')}</h4>
            <ul className="space-y-3">
              <li>
                <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://wa.me/32493505641" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={BUSINESS.linkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-6 py-1 text-body text-white/80 hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 pr-20 md:pr-24">
          <div className="text-body-sm text-white/60">{copyright}</div>
          <div className="flex gap-6 flex-wrap justify-center relative z-10">
            <LocalizedLink to="/privacy" className="inline-flex items-center min-h-6 py-1 text-body-sm text-white/60 hover:text-white transition-colors">
              {t('common.footer.privacy')}
            </LocalizedLink>
            <LocalizedLink to="/terms" className="inline-flex items-center min-h-6 py-1 text-body-sm text-white/60 hover:text-white transition-colors">
              {t('common.footer.terms')}
            </LocalizedLink>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="inline-flex items-center min-h-6 py-1 text-body-sm text-white/60 hover:text-white transition-colors relative z-10"
            >
              {t('common.footer.cookies')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
