import { createFileRoute } from '@tanstack/react-router'
import { Search, Plus, Eye, MapPin, Briefcase } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/app/agentur/kandidaten')({
  component: CandidatesPage,
})

const candidates = [
  { name: 'Anna Müller', role: 'Senior Frontend Entwicklerin', location: 'Berlin', views: 47, status: 'active' },
  { name: 'Marco Weber', role: 'Backend Developer', location: 'München', views: 12, status: 'active' },
  { name: 'Lisa Hoffmann', role: 'UX Designerin', location: 'Hamburg', views: 31, status: 'active' },
  { name: 'Thomas Klein', role: 'DevOps Engineer', location: 'Frankfurt', views: 8, status: 'draft' },
  { name: 'Sarah Fischer', role: 'Data Scientist', location: 'Stuttgart', views: 22, status: 'active' },
  { name: 'Jan Schmidt', role: 'Product Manager', location: 'Köln', views: 15, status: 'active' },
]

function CandidatesPage() {
  const [search, setSearch] = useState('')

  const filtered = candidates.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.role.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Kandidaten</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" /> Kandidat hinzufügen
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Kandidaten suchen..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div key={c.name} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-sm">
                {c.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-gray-900">{c.name}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${c.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                  {c.status === 'active' ? 'Aktiv' : 'Entwurf'}
                </span>
              </div>
            </div>
            <div className="space-y-1 text-sm text-gray-500">
              <p className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {c.role}</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {c.location}</p>
              <p className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> {c.views} Aufrufe</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
