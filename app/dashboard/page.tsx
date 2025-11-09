
'use client';
import DashboardStats from '@/components/DashboardStats';

export default function DashboardPage() {
  return (
    <section className="min-h-screen px-6 py-10">
      <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mb-4">
        Dashboard OCR
      </h2>
      <p className="text-gray-300 mb-8">Statistici despre facturile procesate și rata de succes OCR.</p>
      <DashboardStats />
    </section>
  );
}
