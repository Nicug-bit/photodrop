'use client';
import ScanOverlay from '@/components/ScanOverlay';

export default function ScanPage() {
  return (
    <section className="min-h-screen px-6 py-10 flex flex-col items-center">
      <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mb-4">
        Scanare live
      </h2>
      <p className="text-gray-300 mb-8">Poziționează factura în cadru pentru scanare automată.</p>
      <ScanOverlay />
    </section>
  );
}
