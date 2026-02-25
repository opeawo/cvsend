import { Link, useMatchRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, FileText, BarChart3, Share2, Bell, Settings, Users, Building2 } from 'lucide-react'
import { Logo } from '@/components/common/logo'
import { useAuthStore } from '@/stores/auth-store'
import { useUIStore } from '@/stores/ui-store'
import { cn } from '@/lib/utils'

interface NavItem {
  to: string
  icon: React.ElementType
  labelKey: string
}

const jobseekerNav: NavItem[] = [
  { to: '/app', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
  { to: '/app/lebenslauf', icon: FileText, labelKey: 'nav.cvs' },
  { to: '/app/analytik', icon: BarChart3, labelKey: 'nav.analytics' },
  { to: '/app/freigaben', icon: Share2, labelKey: 'nav.shares' },
  { to: '/app/benachrichtigungen', icon: Bell, labelKey: 'nav.notifications' },
]

const recruiterNav: NavItem[] = [
  { to: '/app/recruiter', icon: Users, labelKey: 'nav.recruiter' },
]

const agencyNav: NavItem[] = [
  { to: '/app/agentur', icon: Building2, labelKey: 'nav.agency' },
]

export function Sidebar() {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const { sidebarOpen } = useUIStore()
  const matchRoute = useMatchRoute()

  const navItems = [
    ...jobseekerNav,
    ...(user?.role === 'recruiter' ? recruiterNav : []),
    ...(user?.role === 'agency' ? agencyNav : []),
    { to: '/app/einstellungen', icon: Settings, labelKey: 'nav.settings' },
  ]

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col bg-white border-r border-gray-200 transition-all duration-200',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className={cn('h-16 flex items-center border-b border-gray-200', sidebarOpen ? 'px-6' : 'px-3 justify-center')}>
        {sidebarOpen ? <Logo linkTo="/app" /> : (
          <Link to="/app" className="bg-primary-600 text-white px-1.5 py-0.5 rounded-md text-sm font-bold">CV</Link>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = item.to === '/app'
              ? matchRoute({ to: '/app', fuzzy: false })
              : matchRoute({ to: item.to, fuzzy: true })

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span>{t(item.labelKey)}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {sidebarOpen && (
        <div className="p-4 border-t border-gray-200">
          <div className="bg-primary-50 rounded-lg p-3">
            <p className="text-xs font-semibold text-primary-700 mb-1">Professional Plan</p>
            <p className="text-xs text-primary-600">Alle Funktionen freigeschaltet</p>
          </div>
        </div>
      )}
    </aside>
  )
}
