import { useTranslation } from 'react-i18next'
import { Bell, Search, Menu, ChevronDown, LogOut, Settings, User } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useState, useRef, useEffect } from 'react'
import { Logo } from '@/components/common/logo'
import { LanguageSwitcher } from '@/components/common/language-switcher'
import { useAuthStore } from '@/stores/auth-store'
import { useNotificationStore } from '@/stores/notification-store'
import { useUIStore } from '@/stores/ui-store'


export function Topbar() {
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const { unreadCount } = useNotificationStore()
  const { toggleSidebar, toggleMobileMenu } = useUIStore()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={toggleMobileMenu} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
          <Menu className="w-5 h-5" />
        </button>
        <button onClick={toggleSidebar} className="hidden lg:block p-2 hover:bg-gray-100 rounded-lg">
          <Menu className="w-5 h-5" />
        </button>
        <Logo className="lg:hidden" linkTo="/app" />
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={t('actions.search') + '...'}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <LanguageSwitcher />

        <Link
          to="/app/benachrichtigungen"
          className="relative p-2 hover:bg-gray-100 rounded-lg"
        >
          <Bell className="w-5 h-5 text-gray-600" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Link>

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 pl-3 pr-2 py-1.5 hover:bg-gray-100 rounded-lg"
          >
            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-semibold">
              {user?.name.charAt(0)}
            </div>
            <span className="hidden sm:block text-sm font-medium text-gray-700">{user?.name.split(' ')[0]}</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <Link to="/app/einstellungen/profil" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>
                <User className="w-4 h-4" /> {t('nav.profile')}
              </Link>
              <Link to="/app/einstellungen" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>
                <Settings className="w-4 h-4" /> {t('nav.settings')}
              </Link>
              <button onClick={() => { logout(); setUserMenuOpen(false) }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-gray-50">
                <LogOut className="w-4 h-4" /> {t('nav.logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
