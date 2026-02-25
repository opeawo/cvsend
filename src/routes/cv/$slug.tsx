import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { cvService } from '@/services/cv-service'
import { shareService } from '@/services/share-service'
import { AccessGate } from '@/components/sharing/access-gate'
import { FileText, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, MessageSquare, Clock, XCircle } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/cv/$slug')({
  component: PublicCVViewer,
})

function PublicCVViewer() {
  const { t } = useTranslation('viewer')
  const { slug } = Route.useParams()
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(100)
  const [showComments, setShowComments] = useState(false)

  // First try to find share link by slug
  const { data: share, isLoading: shareLoading } = useQuery({
    queryKey: ['share-public', slug],
    queryFn: () => shareService.getByUrl(slug),
  })

  // Load CV: either by slug directly or via share's cvId
  const { data: cv, isLoading: cvLoading } = useQuery({
    queryKey: ['cv-public', slug, share?.cvId],
    queryFn: async () => {
      // Try direct slug match first
      const direct = await cvService.getBySlug(slug)
      if (direct) return direct
      // Fall back to loading via share's cvId
      if (share?.cvId) return cvService.getById(share.cvId)
      return null
    },
    enabled: !shareLoading,
  })

  const isLoading = shareLoading || cvLoading

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center bg-gray-100"><div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full" /></div>
  }

  if (!cv) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900">CV nicht gefunden</h1>
          <p className="text-gray-500 mt-1">Dieser Link ist ungültig oder wurde widerrufen.</p>
        </div>
      </div>
    )
  }

  // Check if share is revoked
  if (share && !share.isActive) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-red-300 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900">{t('revoked')}</h1>
          <p className="text-gray-500 mt-1">{t('revokedMessage')}</p>
        </div>
      </div>
    )
  }

  // Check if share is expired
  if (share?.permissions.expiryEnabled && share.permissions.expiresAt) {
    if (new Date(share.permissions.expiresAt) < new Date()) {
      return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <Clock className="w-16 h-16 text-amber-300 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-gray-900">{t('expired')}</h1>
            <p className="text-gray-500 mt-1">{t('expiredMessage')}</p>
          </div>
        </div>
      )
    }
  }

  const viewerContent = (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top bar */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <span className="bg-primary-600 text-white px-1.5 py-0.5 rounded-md text-xs font-bold">CV</span>
          <span className="text-sm font-medium text-gray-900">.de</span>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-gray-600">{cv.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <MessageSquare className="w-4 h-4" /> {t('comments')}
          </button>
          <span className="text-xs text-gray-400">{t('poweredBy')}</span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* PDF Viewer Area */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage <= 1} className="p-1.5 hover:bg-gray-100 rounded disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm text-gray-600">Seite {currentPage} von {cv.pageCount}</span>
              <button onClick={() => setCurrentPage(Math.min(cv.pageCount, currentPage + 1))} disabled={currentPage >= cv.pageCount} className="p-1.5 hover:bg-gray-100 rounded disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="p-1.5 hover:bg-gray-100 rounded"><ZoomOut className="w-4 h-4" /></button>
              <span className="text-xs text-gray-500 w-10 text-center">{zoom}%</span>
              <button onClick={() => setZoom(Math.min(200, zoom + 10))} className="p-1.5 hover:bg-gray-100 rounded"><ZoomIn className="w-4 h-4" /></button>
            </div>
          </div>

          {/* PDF Content */}
          <div className="flex-1 overflow-auto flex items-start justify-center p-8">
            <div
              className="bg-white rounded-lg shadow-lg border relative"
              style={{ width: `${595 * (zoom / 100)}px`, minHeight: `${842 * (zoom / 100)}px` }}
            >
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <div className="opacity-[0.04] rotate-[-30deg]">
                  <p className="text-5xl font-bold text-gray-900 whitespace-nowrap" style={{ fontSize: `${3 * (zoom / 100)}rem` }}>
                    {t('confidential')} – Anna Müller
                  </p>
                </div>
              </div>

              {/* Mock CV Content */}
              <div className="p-8 relative z-10" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
                <div className="space-y-6" style={{ width: '595px' }}>
                  <div className="border-b border-gray-200 pb-4">
                    <h1 className="text-3xl font-bold text-gray-900">Anna Müller</h1>
                    <p className="text-lg text-primary-600 font-medium mt-1">Senior Frontend Entwicklerin</p>
                    <p className="text-sm text-gray-500 mt-2">Berlin, Deutschland | anna.mueller@gmail.com | +49 170 1234567</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-primary-600 pb-1">Berufserfahrung</h2>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between"><p className="font-semibold">Senior Frontend Engineer</p><span className="text-sm text-gray-500">Jan 2022 – heute</span></div>
                        <p className="text-primary-600 text-sm">SAP SE, Walldorf</p>
                        <ul className="mt-1 text-sm text-gray-600 list-disc list-inside space-y-0.5">
                          <li>Leitung der Frontend-Architektur für SAP Analytics Cloud</li>
                          <li>Einführung von React Server Components und Micro-Frontends</li>
                          <li>Mentoring von 4 Junior-Entwicklern</li>
                        </ul>
                      </div>
                      <div>
                        <div className="flex justify-between"><p className="font-semibold">Frontend Developer</p><span className="text-sm text-gray-500">Mär 2019 – Dez 2021</span></div>
                        <p className="text-primary-600 text-sm">Zalando SE, Berlin</p>
                        <ul className="mt-1 text-sm text-gray-600 list-disc list-inside space-y-0.5">
                          <li>Entwicklung der Zalando Lounge Webanwendung mit React/TypeScript</li>
                          <li>Performance-Optimierung: Ladezeit um 40% reduziert</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-primary-600 pb-1">Ausbildung</h2>
                    <div className="flex justify-between"><p className="font-semibold">M.Sc. Informatik</p><span className="text-sm text-gray-500">2016 – 2018</span></div>
                    <p className="text-sm text-gray-600">Technische Universität Berlin</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-primary-600 pb-1">Fähigkeiten</h2>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'TypeScript', 'Next.js', 'Node.js', 'GraphQL', 'Tailwind CSS', 'Testing Library', 'CI/CD', 'Agile/Scrum'].map((s) => (
                        <span key={s} className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-md text-xs font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-primary-600 pb-1">Sprachen</h2>
                    <p className="text-sm text-gray-600">Deutsch (Muttersprache), Englisch (C1), Französisch (B1)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Sidebar */}
        {showComments && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">{t('comments')}</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">Thomas Schmidt</span>
                  <span className="text-xs text-gray-400">Hays</span>
                </div>
                <p className="text-sm text-gray-600">Sehr beeindruckender Lebenslauf! Die Projekterfahrung ist genau das, was wir suchen.</p>
                <p className="text-xs text-gray-400 mt-1">Vor 2 Tagen · Seite 1</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">Thomas Schmidt</span>
                  <span className="text-xs text-gray-400">Hays</span>
                </div>
                <p className="text-sm text-gray-600">Könnten Sie uns bitte noch Arbeitszeugnisse zusenden?</p>
                <p className="text-xs text-gray-400 mt-1">Vor 1 Tag · Seite 2</p>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <textarea
                placeholder={t('commentPlaceholder')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows={2}
              />
              <button className="mt-2 w-full py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
                {t('addComment')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  // If a share exists, wrap with access gate; otherwise show directly
  if (share) {
    return <AccessGate share={share} slug={slug}>{viewerContent}</AccessGate>
  }

  return viewerContent
}
