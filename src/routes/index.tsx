import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Eye, Lock, BarChart3, Users, Building2, FileText, Shield, CheckCircle } from 'lucide-react'
import { MarketingHeader } from '@/components/layout/marketing-header'
import { Footer } from '@/components/layout/footer'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  const { t } = useTranslation('landing')

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <MarketingHeader />

      {/* Hero */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
            {t('hero.title')}{' '}
            <span className="text-primary-600">{t('hero.titleAccent')}</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth/registrieren"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              {t('hero.cta')} <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              {t('hero.ctaSecondary')}
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t('features.title')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { key: 'jobseekers', icon: FileText, color: 'bg-blue-50 text-blue-600' },
              { key: 'recruiters', icon: Users, color: 'bg-green-50 text-green-600' },
              { key: 'agencies', icon: Building2, color: 'bg-purple-50 text-purple-600' },
            ].map(({ key, icon: Icon, color }) => (
              <div key={key} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t(`features.${key}.title`)}</h3>
                <p className="text-gray-500 mb-4">{t(`features.${key}.description`)}</p>
                <ul className="space-y-2">
                  {['feature1', 'feature2', 'feature3'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                      {t(`features.${key}.${f}`)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('demo.title')}</h2>
          <p className="text-gray-500 mb-10">{t('demo.subtitle')}</p>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Mock CV Viewer */}
            <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-300 text-center">
                  cv.de/anna-mueller
                </div>
              </div>
            </div>
            <div className="p-8 bg-gray-50">
              <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm border p-8 relative">
                {/* Watermark overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] rotate-[-30deg]">
                  <p className="text-6xl font-bold text-gray-900 whitespace-nowrap">Vertraulich – Anna Müller</p>
                </div>
                {/* Mock CV content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Anna Müller</h3>
                    <p className="text-primary-600 font-medium">Senior Frontend Entwicklerin</p>
                    <p className="text-sm text-gray-500 mt-1">Berlin, Deutschland</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <div className="w-1 h-4 bg-primary-600 rounded" /> Berufserfahrung
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between">
                          <p className="font-medium text-gray-800">Senior Frontend Engineer</p>
                          <span className="text-sm text-gray-500">2022 – heute</span>
                        </div>
                        <p className="text-sm text-primary-600">SAP SE, Walldorf</p>
                        <div className="mt-1 h-2 bg-gray-100 rounded w-full" />
                        <div className="mt-1 h-2 bg-gray-100 rounded w-4/5" />
                      </div>
                      <div>
                        <div className="flex justify-between">
                          <p className="font-medium text-gray-800">Frontend Developer</p>
                          <span className="text-sm text-gray-500">2019 – 2022</span>
                        </div>
                        <p className="text-sm text-primary-600">Zalando SE, Berlin</p>
                        <div className="mt-1 h-2 bg-gray-100 rounded w-full" />
                        <div className="mt-1 h-2 bg-gray-100 rounded w-3/5" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <div className="w-1 h-4 bg-primary-600 rounded" /> Fähigkeiten
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'GraphQL'].map((skill) => (
                        <span key={skill} className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-md text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Analytics preview */}
              <div className="mt-6 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="bg-white rounded-lg border p-3 text-center">
                  <Eye className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900">47</p>
                  <p className="text-xs text-gray-500">Aufrufe</p>
                </div>
                <div className="bg-white rounded-lg border p-3 text-center">
                  <BarChart3 className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900">2:34</p>
                  <p className="text-xs text-gray-500">Durchschn. Zeit</p>
                </div>
                <div className="bg-white rounded-lg border p-3 text-center">
                  <Lock className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900">DSGVO</p>
                  <p className="text-xs text-gray-500">Konform</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-8">{t('social.title')}</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-40">
            {['SAP', 'Siemens', 'BMW', 'Deutsche Telekom', 'Bosch', 'Allianz'].map((company) => (
              <span key={company} className="text-xl sm:text-2xl font-bold text-gray-900">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* GDPR Badge */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-green-50 rounded-full px-6 py-3 mb-6">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">100% DSGVO-konform – Daten in Deutschland gehostet</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t('cta.title')}</h2>
          <p className="text-primary-100 mb-8">{t('cta.subtitle')}</p>
          <Link
            to="/auth/registrieren"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
          >
            {t('cta.button')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
