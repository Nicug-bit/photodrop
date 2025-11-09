'use client';
import { useEffect, useState } from 'react';
import { fetchHistory } from '@/lib/fetchHistory';
import { OCREntry } from '@/types/ocr-entry';

export default function HistoryList() {
  const [entries, setEntries] = useState<OCREntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [cui, setCui] = useState('');
  const [date, setDate] = useState('');

  const loadData = async () => {
    setLoading(true);
    const data = await fetchHistory({ cui, date });
    setEntries(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Formulare filtre */}
      <form
        onSubmit={e => {
          e.preventDefault();
          loadData();
        }}
        className="flex flex-col sm:flex-row gap-4 items-end"
      >
        <div className="flex-1">
          <label className="block text-sm text-gray-400">CUI</label>
          <input
            type="text"
            value={cui}
            onChange={e => setCui(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Ex: RO12345678"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm text-gray-400">Data</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 transition-colors"
        >
          Caută
        </button>
      </form>

      {/* Rezultate */}
      {loading ? (
        <p className="text-purple-400 text-sm animate-pulse">Se încarcă istoricul…</p>
      ) : entries.length === 0 ? (
        <p className="text-gray-400 text-sm">Nicio factură găsită.</p>
      ) : (
        <ul className="space-y-4">
          {entries.map(entry => (
            <li key={entry.id} className="bg-gray-800 p-4 rounded-lg shadow-md text-sm border border-gray-700">
              <p><strong>📅 Data:</strong> {entry.date}</p>
              <p><strong>💰 Total:</strong> {entry.total} RON</p>
              <p><strong>🏢 CUI:</strong> {entry.cui || '—'}</p>
              <p><strong>🏦 IBAN:</strong> {entry.iban || '—'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
