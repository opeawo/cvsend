import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, GripVertical, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/agentur/cv-deck/neu')({
  component: NewCVDeck,
})

const allCandidates = [
  { id: '1', name: 'Anna Müller', role: 'Senior Frontend Entwicklerin' },
  { id: '2', name: 'Marco Weber', role: 'Backend Developer' },
  { id: '3', name: 'Lisa Hoffmann', role: 'UX Designerin' },
  { id: '4', name: 'Thomas Klein', role: 'DevOps Engineer' },
  { id: '5', name: 'Sarah Fischer', role: 'Data Scientist' },
]

function NewCVDeck() {
  const [title, setTitle] = useState('')
  const [selected, setSelected] = useState<typeof allCandidates>([])

  const available = allCandidates.filter((c) => !selected.find((s) => s.id === c.id))

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/app/agentur/cv-deck" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></Link>
        <h1 className="text-xl font-bold text-gray-900">Neues CV-Deck erstellen</h1>
      </div>

      <div className="max-w-3xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Deck-Titel</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="z.B. Frontend-Entwickler für SAP" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Available */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Verfügbare Kandidaten</h3>
            <div className="space-y-2">
              {available.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.role}</p>
                  </div>
                  <button onClick={() => setSelected([...selected, c])} className="p-1 hover:bg-primary-50 rounded">
                    <Plus className="w-4 h-4 text-primary-600" />
                  </button>
                </div>
              ))}
              {available.length === 0 && <p className="text-sm text-gray-400 text-center py-4">Alle Kandidaten hinzugefügt</p>}
            </div>
          </div>

          {/* Selected */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Im Deck ({selected.length})</h3>
            <div className="space-y-2">
              {selected.map((c, i) => (
                <div key={c.id} className="flex items-center gap-2 p-3 rounded-lg border border-primary-100 bg-primary-50/30">
                  <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.role}</p>
                  </div>
                  <button onClick={() => setSelected(selected.filter((_, j) => j !== i))} className="p-1 hover:bg-red-50 rounded">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              ))}
              {selected.length === 0 && <p className="text-sm text-gray-400 text-center py-4">Kandidaten aus der Liste links hinzufügen</p>}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link to="/app/agentur/cv-deck" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Abbrechen</Link>
          <button
            onClick={() => toast.success('CV-Deck erstellt!')}
            disabled={!title || selected.length === 0}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50"
          >
            Deck erstellen
          </button>
        </div>
      </div>
    </div>
  )
}
