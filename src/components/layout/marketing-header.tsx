import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Logo } from '@/components/common/logo'
import { LanguageSwitcher } from '@/components/common/language-switcher'
import { useAuthStore } from '@/stores/auth-store'

export function MarketingHeader() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuthStore()

  return (
    <header className="h-16 border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/preise" className="text-sm text-gray-600 hover:text-gray-900">{t('nav.pricing')}</Link>
          <LanguageSwitcher />
          {isAuthenticated ? (
            <Link to="/app" className="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
              {t('nav.dashboard')}
            </Link>
          ) : (
            <>
              <Link to="/auth/anmelden" className="text-sm text-gray-600 hover:text-gray-900">{t('nav.login')}</Link>
              <Link to="/auth/registrieren" className="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                {t('nav.signup')}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
