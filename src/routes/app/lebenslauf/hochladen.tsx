import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useState, useCallback } from 'react'
import { Upload, FileText, Check, Copy, ArrowRight, ArrowLeft } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cvService } from '@/services/cv-service'
import { useAuthStore } from '@/stores/auth-store'
import { slugify, formatFileSize } from '@/lib/utils'
import { MAX_FILE_SIZE } from '@/lib/constants'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/lebenslauf/hochladen')({
  component: UploadPage,
})

function UploadPage() {
  const { t } = useTranslation('dashboard')
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()

  const [step, setStep] = useState(1)
  const [file, setFile] = useState<File | null>(null)
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [createdLink, setCreatedLink] = useState('')
  const [copied, setCopied] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const createCV = useMutation({
    mutationFn: (input: Parameters<typeof cvService.create>[1]) =>
      cvService.create(user!.id, input),
    onSuccess: (cv) => {
      queryClient.invalidateQueries({ queryKey: ['cvs'] })
      setCreatedLink(`cv.de/${cv.slug}`)
      setStep(4)
    },
  })

  const handleFile = useCallback((f: File) => {
    if (f.type !== 'application/pdf') {
      toast.error('Nur PDF-Dateien sind erlaubt')
      return
    }
    if (f.size > MAX_FILE_SIZE) {
      toast.error('Datei ist zu groß (max. 10 MB)')
      return
    }
    setFile(f)
    setFileUrl(URL.createObjectURL(f))
    setTitle(f.name.replace('.pdf', ''))
    setSlug(slugify(f.name.replace('.pdf', '')))
    setStep(2)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [handleFile])

  const handlePublish = () => {
    if (!file || !fileUrl) return
    createCV.mutate({
      title,
      slug,
      fileName: file.name,
      fileUrl,
      fileSize: file.size,
      pageCount: 2,
    })
  }

  const copyLink = () => {
    navigator.clipboard.writeText(`https://${createdLink}`)
    setCopied(true)
    toast.success(t('upload.copyLink') + '!')
    setTimeout(() => setCopied(false), 2000)
  }

  const steps = [t('upload.step1'), t('upload.step2'), t('upload.step3'), t('upload.step4')]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('upload.title')}</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              i + 1 < step ? 'bg-success text-white' :
              i + 1 === step ? 'bg-primary-600 text-white' :
              'bg-gray-200 text-gray-500'
            }`}>
              {i + 1 < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-xs hidden sm:block ${i + 1 === step ? 'text-primary-700 font-medium' : 'text-gray-500'}`}>{label}</span>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i + 1 < step ? 'bg-success' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* Step 1: Upload */}
        {step === 1 && (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${
              dragOver ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
            }`}
            onClick={() => {
              const input = document.createElement('input')
              input.type = 'file'
              input.accept = '.pdf'
              input.onchange = (e) => {
                const f = (e.target as HTMLInputElement).files?.[0]
                if (f) handleFile(f)
              }
              input.click()
            }}
          >
            <Upload className={`w-12 h-12 mx-auto mb-4 ${dragOver ? 'text-primary-500' : 'text-gray-400'}`} />
            <p className="text-gray-700 font-medium">
              {dragOver ? t('upload.dropzoneActive') : t('upload.dropzone')}
            </p>
            <p className="text-sm text-gray-500 mt-1">{t('upload.maxSize')}</p>
          </div>
        )}

        {/* Step 2: Preview */}
        {step === 2 && file && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <FileText className="w-10 h-10 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
              </div>
            </div>
            {fileUrl && (
              <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center min-h-[300px]">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">PDF-Vorschau</p>
                  <p className="text-xs text-gray-400 mt-1">{file.name}</p>
                </div>
              </div>
            )}
            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-4 h-4" /> {t('actions.back', { ns: 'common' })}
              </button>
              <button onClick={() => setStep(3)} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
                {t('actions.next', { ns: 'common' })} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Configure */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('upload.titleLabel')}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('upload.titlePlaceholder')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('upload.slugLabel')}</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-sm text-gray-500">cv.de/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">{t('upload.slugHelp', { slug })}</p>
            </div>
            <div className="flex justify-between pt-4">
              <button onClick={() => setStep(2)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-4 h-4" /> {t('actions.back', { ns: 'common' })}
              </button>
              <button
                onClick={handlePublish}
                disabled={createCV.isPending}
                className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50"
              >
                {createCV.isPending ? t('common.loading', { ns: 'common' }) : t('upload.publish')}
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{t('upload.success')}</h2>
            <p className="text-gray-500 mb-6">{t('upload.successMessage')}</p>
            <div className="flex items-center gap-2 max-w-md mx-auto bg-gray-50 border border-gray-200 rounded-lg p-2">
              <span className="flex-1 text-sm font-medium text-primary-700 pl-2">{createdLink}</span>
              <button
                onClick={copyLink}
                className="flex items-center gap-1 px-3 py-1.5 bg-primary-600 text-white rounded-md text-sm font-medium hover:bg-primary-700"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? t('actions.copied', { ns: 'common' }) : t('upload.copyLink')}
              </button>
            </div>
            <div className="mt-6">
              <button
                onClick={() => navigate({ to: '/app/lebenslauf' })}
                className="text-sm text-primary-600 hover:underline"
              >
                {t('actions.back', { ns: 'common' })} zu meinen Lebensläufen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
