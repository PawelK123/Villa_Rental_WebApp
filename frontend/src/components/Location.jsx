export default function Location() {
    return (
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Lokalizacja</h2>
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Lokalizacja apartamentu"
            src="https://www.google.com/maps?q=38.1557481,-0.6369348&z=17&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
        <p className="text-center text-gray-500 mt-4">La Marina El Pinet, Comunitat Valenciana, Hiszpania</p>
      </section>
    )
  }
