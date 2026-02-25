import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Logo } from '@/components/common/logo'
import { useAuthStore } from '@/stores/auth-store'
import { mockUsers } from '@/data/users'

export const Route = createFileRoute('/auth/anmelden')({
  component: LoginPage,
})

function LoginPage() {
  const { t } = useTranslation('auth')
  const { login } = useAuthStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('anna.mueller@gmail.com')
  const [password, setPassword] = useState('demo123')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const user = mockUsers.find((u) => u.email === email)
    if (user) {
      login(user)
      navigate({ to: '/app' })
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo className="justify-center mb-6" />
          <h1 className="text-2xl font-bold text-gray-900">{t('login.title')}</h1>
          <p className="text-gray-500 mt-1">{t('login.subtitle')}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
              {t('login.withXing')}
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
              {t('login.withLinkedIn')}
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-gray-500">{t('login.orDivider')}</span></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('login.email')}</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('login.password')}</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div className="flex justify-end">
              <Link to="/auth/passwort-vergessen" className="text-sm text-primary-600 hover:underline">{t('login.forgotPassword')}</Link>
            </div>
            <button type="submit" className="w-full py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
              {t('login.submit')}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          {t('login.noAccount')}{' '}
          <Link to="/auth/registrieren" className="text-primary-600 font-medium hover:underline">{t('login.signUp')}</Link>
        </p>
      </div>
    </div>
  )
}
