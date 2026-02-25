import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Check, ChevronDown } from 'lucide-react'
import { MarketingHeader } from '@/components/layout/marketing-header'
import { Footer } from '@/components/layout/footer'
import { useState } from 'react'

export const Route = createFileRoute('/preise')({
  component: PricingPage,
})

function PricingPage() {
  const { t } = useTranslation('pricing')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const tiers = [
    { key: 'free', featured: false },
    { key: 'professional', featured: true },
    { key: 'agency', featured: false },
  ] as const

  return (
    <div className="min-h-screen flex flex-col">
      <MarketingHeader />
      <main className="flex-1 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900">{t('title')}</h1>
            <p className="mt-4 text-lg text-gray-500">{t('subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map(({ key, featured }) => {
              const features = t(`${key}.features`, { returnObjects: true }) as string[]
              return (
                <div
                  key={key}
                  className={`relative rounded-2xl p-8 ${featured ? 'bg-primary-600 text-white ring-2 ring-primary-600 scale-105' : 'bg-white border border-gray-200'}`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-warning text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                      {t('professional.popular')}
                    </span>
                  )}
                  <h3 className={`text-xl font-bold ${featured ? 'text-white' : 'text-gray-900'}`}>{t(`${key}.name`)}</h3>
                  <p className={`mt-1 text-sm ${featured ? 'text-primary-100' : 'text-gray-500'}`}>{t(`${key}.description`)}</p>
                  <div className="mt-6 mb-8">
                    <span className={`text-4xl font-bold ${featured ? 'text-white' : 'text-gray-900'}`}>€{t(`${key}.price`)}</span>
                    <span className={`text-sm ${featured ? 'text-primary-200' : 'text-gray-500'}`}>{t('monthly')}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${featured ? 'text-primary-200' : 'text-success'}`} />
                        <span className={featured ? 'text-primary-50' : 'text-gray-600'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/auth/registrieren"
                    className={`block text-center py-2.5 rounded-lg font-medium transition-colors ${featured ? 'bg-white text-primary-700 hover:bg-primary-50' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
                  >
                    {t(`${key}.cta`)}
                  </Link>
                </div>
              )
            })}
          </div>

          {/* FAQ */}
          <div className="max-w-2xl mx-auto mt-20">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">{t('faq.title')}</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setOpenFaq(openFaq === n ? null : n)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="font-medium text-gray-900">{t(`faq.q${n}`)}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openFaq === n ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === n && (
                    <div className="px-4 pb-4 text-sm text-gray-500">{t(`faq.a${n}`)}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
