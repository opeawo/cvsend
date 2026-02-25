import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Eye, Building2, ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/app/recruiter/')({
  component: RecruiterDashboard,
})

function RecruiterDashboard() {
  useTranslation()

  const recentCVs = [
    { name: 'Anna Müller', role: 'Senior Frontend Entwicklerin', slug: 'anna-mueller', views: 47, lastViewed: '24.02.2026' },
    { name: 'Marco Weber', role: 'Backend Developer', slug: 'marco-weber', views: 12, lastViewed: '23.02.2026' },
    { name: 'Lisa Hoffmann', role: 'UX Designerin', slug: 'lisa-hoffmann', views: 31, lastViewed: '22.02.2026' },
  ]

  const atsIntegrations = [
    { name: 'Personio', status: 'Verfügbar', color: 'bg-green-50 text-green-700' },
    { name: 'SAP SuccessFactors', status: 'Verfügbar', color: 'bg-green-50 text-green-700' },
    { name: 'Workday', status: 'Bald verfügbar', color: 'bg-yellow-50 text-yellow-700' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h1>

      {/* Recent CVs */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Kürzlich angesehene Lebensläufe</h2>
        <div className="space-y-3">
          {recentCVs.map((cv) => (
            <Link
              key={cv.slug}
              to="/cv/$slug"
              params={{ slug: cv.slug }}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-sm">
                  {cv.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{cv.name}</p>
                  <p className="text-sm text-gray-500">{cv.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {cv.views}</span>
                <span>{cv.lastViewed}</span>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ATS Integrations */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-900 mb-4">ATS-Integrationen</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {atsIntegrations.map((ats) => (
            <div key={ats.name} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-gray-900">{ats.name}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${ats.color}`}>{ats.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
