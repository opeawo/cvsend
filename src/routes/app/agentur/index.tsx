import { createFileRoute, Link } from '@tanstack/react-router'
import { Users, LayoutGrid, Eye, TrendingUp } from 'lucide-react'

export const Route = createFileRoute('/app/agentur/')({
  component: AgencyDashboard,
})

function AgencyDashboard() {
  const stats = [
    { label: 'Kandidaten', value: '24', icon: Users },
    { label: 'CV Decks', value: '5', icon: LayoutGrid },
    { label: 'Gesamtaufrufe', value: '312', icon: Eye },
    { label: 'Diesen Monat', value: '+48', icon: TrendingUp },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Agentur Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <stat.icon className="w-5 h-5 text-primary-600 mb-2" />
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Link to="/app/agentur/kandidaten" className="bg-white rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-sm transition-all">
          <Users className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Kandidaten verwalten</h3>
          <p className="text-sm text-gray-500">Portfolio von Kandidaten-Lebensläufen verwalten und organisieren</p>
        </Link>
        <Link to="/app/agentur/cv-deck" className="bg-white rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-sm transition-all">
          <LayoutGrid className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">CV-Deck erstellen</h3>
          <p className="text-sm text-gray-500">Kuratierte Shortlists als einzelnen Link teilen</p>
        </Link>
      </div>
    </div>
  )
}
