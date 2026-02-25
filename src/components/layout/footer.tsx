import { useTranslation } from 'react-i18next'
import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/common/logo'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Logo className="mb-4" />
            <p className="text-sm text-gray-500">
              Die sichere Plattform zum Teilen von Lebensläufen. Volle Kontrolle, Analytik und DSGVO-Konformität.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Produkt</h4>
            <ul className="space-y-2">
              <li><Link to="/preise" className="text-sm text-gray-500 hover:text-gray-700">{t('nav.pricing')}</Link></li>
              <li><Link to="/auth/registrieren" className="text-sm text-gray-500 hover:text-gray-700">{t('nav.signup')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Unternehmen</h4>
            <ul className="space-y-2">
              <li><Link to="/impressum" className="text-sm text-gray-500 hover:text-gray-700">{t('common.impressum')}</Link></li>
              <li><Link to="/datenschutz" className="text-sm text-gray-500 hover:text-gray-700">{t('common.datenschutz')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 text-sm">Kontakt</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-500">info@cv.de</span></li>
              <li><span className="text-sm text-gray-500">Berlin, Deutschland</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} CV.de. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}
