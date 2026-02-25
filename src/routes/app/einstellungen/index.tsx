import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { User, Shield, CreditCard } from 'lucide-react'

export const Route = createFileRoute('/app/einstellungen/')({
  component: SettingsPage,
})

function SettingsPage() {
  const { t } = useTranslation('dashboard')

  const sections = [
    { to: '/app/einstellungen/profil' as const, icon: User, title: t('settings.profile'), desc: 'Name, E-Mail, soziale Profile' },
    { to: '/app/einstellungen/datenschutz' as const, icon: Shield, title: t('settings.gdpr.title'), desc: 'DSGVO, Zugriffprotokoll, Daten exportieren' },
    { to: '/app/einstellungen/abonnement' as const, icon: CreditCard, title: t('settings.subscription.title'), desc: 'Plan verwalten, Rechnungen' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('settings.title')}</h1>
      <div className="grid gap-4">
        {sections.map((section) => (
          <Link
            key={section.to}
            to={section.to}
            className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-sm transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center">
              <section.icon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{section.title}</h3>
              <p className="text-sm text-gray-500">{section.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
