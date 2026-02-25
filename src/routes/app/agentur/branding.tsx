import { createFileRoute } from '@tanstack/react-router'
import { Palette, Globe, Image } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/agentur/branding')({
  component: BrandingPage,
})

function BrandingPage() {
  const [primaryColor, setPrimaryColor] = useState('#1e40af')
  const [companyName, setCompanyName] = useState('Randstad Deutschland')

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">White-Label Branding</h1>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Firmenname</label>
          <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Palette className="w-4 h-4" /> Primärfarbe</label>
          <div className="flex items-center gap-3">
            <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer" />
            <input type="text" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-32" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Image className="w-4 h-4" /> Logo</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary-400">
            <p className="text-sm text-gray-500">Klicken oder hierher ziehen</p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Globe className="w-4 h-4" /> Benutzerdefinierte Domain</label>
          <input type="text" placeholder="kandidaten.ihre-firma.de" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Vorschau</h2>
        <div className="border rounded-lg overflow-hidden">
          <div className="h-12 flex items-center px-4" style={{ backgroundColor: primaryColor }}>
            <span className="text-white font-bold text-sm">{companyName}</span>
          </div>
          <div className="p-4 bg-gray-50">
            <p className="text-sm text-gray-500">So sieht der CV-Viewer mit Ihrem Branding aus</p>
          </div>
        </div>
      </div>

      <button onClick={() => toast.success('Branding gespeichert!')} className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
        Speichern
      </button>
    </div>
  )
}
