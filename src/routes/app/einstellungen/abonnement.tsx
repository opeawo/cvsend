import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/stores/auth-store'
import { Crown } from 'lucide-react'
import { PLAN_TIERS } from '@/lib/constants'

export const Route = createFileRoute('/app/einstellungen/abonnement')({
  component: SubscriptionSettings,
})

function SubscriptionSettings() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuthStore()
  const currentPlan = user?.plan ?? 'free'

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('settings.subscription.title')}</h1>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Crown className="w-6 h-6 text-primary-600" />
          <div>
            <p className="font-semibold text-gray-900">{t('settings.subscription.currentPlan')}: {PLAN_TIERS[currentPlan].name}</p>
            <p className="text-sm text-gray-500">€{PLAN_TIERS[currentPlan].price}/Monat</p>
          </div>
        </div>
        {currentPlan !== 'agency' && (
          <Link to="/preise" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
            {t('settings.subscription.upgrade')}
          </Link>
        )}
      </div>
    </div>
  )
}
