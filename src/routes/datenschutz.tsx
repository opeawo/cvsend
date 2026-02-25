import { createFileRoute } from '@tanstack/react-router'
import { MarketingHeader } from '@/components/layout/marketing-header'
import { Footer } from '@/components/layout/footer'

export const Route = createFileRoute('/datenschutz')({
  component: DatenschutzPage,
})

function DatenschutzPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <MarketingHeader />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Datenschutzerklärung</h1>
        <div className="space-y-6 text-gray-600">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Verantwortlicher</h2>
            <p>CV.de GmbH, Unter den Linden 21, 10117 Berlin, Deutschland. E-Mail: datenschutz@cv.de</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Erhebung und Verarbeitung personenbezogener Daten</h2>
            <p>Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung unserer Dienste erforderlich ist. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 DSGVO.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Ihre Rechte</h2>
            <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten. Sie können Ihre Einwilligung jederzeit widerrufen.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Datenspeicherung</h2>
            <p>Alle Daten werden auf Servern in Deutschland gespeichert und durch moderne Verschlüsselungstechnologien geschützt.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Kontakt</h2>
            <p>Bei Fragen zum Datenschutz erreichen Sie unseren Datenschutzbeauftragten unter datenschutz@cv.de.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
