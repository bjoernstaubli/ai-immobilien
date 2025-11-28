import React from "react";

// Simple single-file React landing page component using Tailwind classes.
// Default export so it can be previewed. Replace images and links as needed.

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-teal-400 rounded-lg flex items-center justify-center text-white font-bold">AI</div>
            <div>
              <h1 className="text-lg font-semibold">AI Immobilien Automation</h1>
              <p className="text-xs text-gray-500">Effizient. Skalierbar. Verkaufen.</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#pricing" className="hover:text-indigo-600">Preise</a>
            <a href="#contact" className="text-white bg-indigo-600 px-4 py-2 rounded-md shadow-sm hover:bg-indigo-700">Kostenlose Demo</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Mehr Abschlüsse, weniger Büroarbeit — <span className="text-indigo-600">KI für Immobilienmakler</span></h2>
            <p className="mt-4 text-gray-600">Automatisiere Exposés, qualifiziere Leads automatisch und beantworte Kundenanfragen rund um die Uhr. Spare Zeit, erhöhe Conversion und fokussiere dich auf Besichtigungen und Abschlüsse.</p>

            <div className="mt-6 flex gap-3">
              <a href="#contact" className="inline-flex items-center px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700">Kostenlose Demo vereinbaren</a>
              <a href="#pricing" className="inline-flex items-center px-4 py-3 border border-gray-200 rounded-md hover:bg-gray-50">Preise ansehen</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="bg-white p-3 rounded-lg shadow-sm">
                <strong>⏱️ Zeitersparnis</strong>
                <div className="text-xs text-gray-500">bis zu 10 Stunden / Woche</div>
              </div>
              <div className="bg-white p-3 rounded-lg shadow-sm">
                <strong>📈 Mehr Leads</strong>
                <div className="text-xs text-gray-500">bessere Qualifizierung & Follow-ups</div>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-lg overflow-hidden shadow-lg border border-gray-100">
              <img src="https://images.unsplash.com/photo-1560184897-6a5f3ebd3d52?auto=format&fit=crop&w=1200&q=60" alt="immobilie" className="w-full h-64 object-cover" />
              <div className="p-5 bg-white">
                <h3 className="font-semibold">Beispiel: KI-optimiertes Exposé</h3>
                <p className="mt-2 text-sm text-gray-600">Elegante 4.5-Zimmer-Wohnung mit Balkon und Bestlage. Lichtdurchflutetes Wohnzimmer, moderne Küche, perfekte Anbindung an ÖV.</p>

                <div className="mt-4 text-xs text-gray-500 grid grid-cols-3 gap-2">
                  <div>🏷️ Preis: 850'000 CHF</div>
                  <div>📐 110 m²</div>
                  <div>🛏️ 4.5 Zimmer</div>
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-500">Demo: Lade ein paar Bilder hoch → die KI erstellt Titel, Text & Highlights automatisch.</div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mt-16">
          <h3 className="text-2xl font-bold">Features</h3>
          <p className="text-gray-600 mt-2">Komponenten, die du sofort nutzen kannst — kein Coding nötig.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">KI-Exposé-Generator</h4>
              <p className="text-sm text-gray-600 mt-2">Aus Fotos & Eckdaten entsteht ein verkaufsstarkes Exposé inklusive Titel, Highlights und Standorttext.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">Lead-Qualifizierung</h4>
              <p className="text-sm text-gray-600 mt-2">Automatische Beurteilung: Heiss / Warm / Kalt. Priorisiere Leads, die wirklich konvertieren.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">24/7 Chatbot</h4>
              <p className="text-sm text-gray-600 mt-2">Beantwortet Anfragen, bucht Besichtigungstermine und verschickt Exposés — rund um die Uhr.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">CRM-Automation</h4>
              <p className="text-sm text-gray-600 mt-2">Automatische Follow-ups, Erinnerungen und E-Mail-Sequenzen — alles integriert.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">Analytics & Reporting</h4>
              <p className="text-sm text-gray-600 mt-2">Welche Kanäle liefern Leads? Welche Exposés konvertieren am besten?</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h4 className="font-semibold">Integration</h4>
              <p className="text-sm text-gray-600 mt-2">Zapier, Make, Google Sheets, Calendly, MailerLite — oder dein bestehendes CRM.</p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-16">
          <h3 className="text-2xl font-bold">Preise</h3>
          <p className="text-gray-600 mt-2">Einstiegsangebote für Einzelmakler & Agenturen.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="text-sm font-semibold text-gray-500">Starter</div>
              <div className="mt-2 text-3xl font-bold">CHF 39<span className="text-sm font-medium">/Monat</span></div>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>Exposé-Generator (limitierte Nutzung)</li>
                <li>Lead-Qualifizierung</li>
                <li>Basic Chatbot</li>
              </ul>
              <div className="mt-4">
                <a href="#contact" className="block text-center px-4 py-2 bg-indigo-600 text-white rounded-md">Kostenlos testen</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border transform scale-102 border-indigo-100">
              <div className="text-sm font-semibold text-gray-500">Pro</div>
              <div className="mt-2 text-3xl font-bold">CHF 79<span className="text-sm font-medium">/Monat</span></div>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>Unbegrenzte Exposés</li>
                <li>Lead-Qualifizierung Advanced</li>
                <li>Chatbot + Terminkalender</li>
                <li>Integrationen & Reporting</li>
              </ul>
              <div className="mt-4">
                <a href="#contact" className="block text-center px-4 py-2 bg-indigo-600 text-white rounded-md">Demo anfragen</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="text-sm font-semibold text-gray-500">Agentur</div>
              <div className="mt-2 text-3xl font-bold">CHF 299<span className="text-sm font-medium">/Monat</span></div>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>Team-Lizenzen</li>
                <li>Custom Automations</li>
                <li>Priority Support</li>
              </ul>
              <div className="mt-4">
                <a href="#contact" className="block text-center px-4 py-2 bg-indigo-600 text-white rounded-md">Kontakt für Angebot</a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 bg-white p-8 rounded-xl shadow-sm border">
          <h3 className="text-2xl font-bold">Kostenlose Demo vereinbaren</h3>
          <p className="text-gray-600 mt-2">Sende uns ein Objekt – wir zeigen dir in 48 Stunden eine optimierte Version.</p>

          <form className="mt-6 grid md:grid-cols-2 gap-4">
            <input className="p-3 border rounded-md" placeholder="Name / Firma" />
            <input className="p-3 border rounded-md" placeholder="E-Mail" />
            <input className="p-3 border rounded-md" placeholder="Telefon (optional)" />
            <input className="p-3 border rounded-md" placeholder="Ort der Immobilie" />
            <textarea className="p-3 border rounded-md md:col-span-2" rows={4} placeholder="Objekt-Link oder kurze Info (Fotos optional)" />
            <div className="md:col-span-2 flex gap-3">
              <button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Demo anfragen</button>
              <button type="button" className="px-4 py-2 border rounded-md">WhatsApp</button>
            </div>
          </form>

          <div className="mt-6 text-sm text-gray-500">Oder schick eine DM auf Instagram: <span className="font-medium">@ai_immo_de</span></div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500">© {new Date().getFullYear()} AI Immobilien Automation — Erstkontakt: kostenlos</footer>
      </main>
    </div>
  );
}
