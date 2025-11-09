'use client';
import HistoryList from '@/components/HistoryList';

export default function HistoryPage() {
  return (
    <section className="min-h-screen px-4 py-6 sm:px-6 sm:py-10">
      <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mb-4 text-center">
        Istoric Facturi
      </h2>
      <p className="text-base sm:text-lg text-gray-300 mb-8 text-center">
        OCR-ul care transformă facturile în date inteligente.
      </p>
      <div className="max-w-3xl mx-auto">
        <HistoryList />
      </div>
    </section>
  );
}
