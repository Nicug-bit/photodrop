import { supabase } from './supabase';
import { OCREntry } from '@/types/ocr-entry';

export async function fetchHistory(filters?: { cui?: string; date?: string }): Promise<OCREntry[]> {
  let query = supabase.from('invoices').select('*').order('date', { ascending: false });

  if (filters?.cui) {
    query = query.ilike('cui', `%${filters.cui}%`);
  }

  if (filters?.date) {
    query = query.eq('date', filters.date);
  }

  const { data, error } = await query;
  if (error) {
    console.error('Eroare la fetch:', error.message);
    return [];
  }

  return data as OCREntry[];
}
