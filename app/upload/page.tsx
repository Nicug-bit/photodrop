'use client';
import UploadBox from '@/components/UploadBox';

export default function UploadPage() {
  return (
    <section className="min-h-screen px-4 py-6 sm:px-6 sm:py-10 flex flex-col items-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mb-4 text-center">
        Adaugă factură
      </h2>
      <p className="text-base sm:text-lg text-gray-300 mb-8 text-center">
        Încarcă fișierul și extrage datele automat cu OCR.
      </p>
      <div className="w-full sm:w-[600px]">
        <UploadBox />
      </div>
    </section>
  );
}
