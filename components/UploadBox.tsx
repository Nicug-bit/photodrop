'use client';
import { useState } from 'react';
import { saveOCR } from '@/lib/ocr';
import OCRPreview from './OCRPreview';
import { parseInvoice } from '@/lib/parser';
 
export default function UploadBox() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/ocr', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();
    setText(data.text);

    const fields = parseInvoice(data.text);

    await saveOCR({
      text: data.text,
      date: new Date().toISOString().split('T')[0],
      total: Number(fields.total || 0),
      cui: fields.cui,
      iban: fields.iban,
      tva: 0,
    });

    setLoading(false);
  };

  return (
    <div className="space-y-6 w-full">
      <input
        type="file"
        onChange={handleUpload}
        className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg shadow-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
      {loading && <p className="text-purple-400 text-sm animate-pulse">Se procesează...</p>}
      {text && <OCRPreview text={text} />}
    </div>
  );
}
