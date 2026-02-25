import { createFileRoute } from '@tanstack/react-router'
import { MarketingHeader } from '@/components/layout/marketing-header'
import { Footer } from '@/components/layout/footer'

export const Route = createFileRoute('/impressum')({
  component: ImpressumPage,
})

function ImpressumPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <MarketingHeader />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Impressum</h1>
        <div className="prose prose-gray">
          <h2 className="text-xl font-semibold mt-6 mb-3">Angaben gemäß § 5 TMG</h2>
          <p className="text-gray-600 mb-4">CV.de GmbH<br/>Unter den Linden 21<br/>10117 Berlin<br/>Deutschland</p>
          <h2 className="text-xl font-semibold mt-6 mb-3">Kontakt</h2>
          <p className="text-gray-600 mb-4">Telefon: +49 30 123456789<br/>E-Mail: info@cv.de</p>
          <h2 className="text-xl font-semibold mt-6 mb-3">Handelsregister</h2>
          <p className="text-gray-600 mb-4">Registergericht: Amtsgericht Charlottenburg<br/>Registernummer: HRB 123456</p>
          <h2 className="text-xl font-semibold mt-6 mb-3">Umsatzsteuer-ID</h2>
          <p className="text-gray-600 mb-4">Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE123456789</p>
          <h2 className="text-xl font-semibold mt-6 mb-3">Geschäftsführung</h2>
          <p className="text-gray-600">Max Mustermann</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
