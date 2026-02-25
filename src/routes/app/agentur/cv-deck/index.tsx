import { createFileRoute, Link } from '@tanstack/react-router'
import { Plus, Eye, Users, Calendar } from 'lucide-react'

export const Route = createFileRoute('/app/agentur/cv-deck/')({
  component: CVDeckList,
})

const decks = [
  { id: '1', title: 'Frontend-Entwickler für SAP', candidates: 4, views: 23, created: '20.02.2026' },
  { id: '2', title: 'Data Scientists – München', candidates: 3, views: 15, created: '18.02.2026' },
  { id: '3', title: 'DevOps Shortlist Q1', candidates: 5, views: 8, created: '10.02.2026' },
]

function CVDeckList() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">CV-Decks</h1>
        <Link to="/app/agentur/cv-deck/neu" className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" /> Neues Deck
        </Link>
      </div>

      <div className="space-y-4">
        {decks.map((deck) => (
          <div key={deck.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 transition-colors">
            <h3 className="font-semibold text-gray-900 mb-2">{deck.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {deck.candidates} Kandidaten</span>
              <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {deck.views} Aufrufe</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {deck.created}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
