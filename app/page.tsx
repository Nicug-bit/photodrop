export default function HomePage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-10 text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
        PhotoDrop
      </h1>
      <p className="text-base sm:text-lg text-gray-300 mb-8">
        OCR-ul care transformă facturile în date inteligente
      </p>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <a
          href="/upload"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white font-medium shadow-lg text-center"
        >
          📤 Încarcă factură
        </a>
        <a
          href="/dashboard"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium shadow-lg text-center"
        >
          📊 Vezi statistici
        </a>
      </div>
    </section>
  );
}
