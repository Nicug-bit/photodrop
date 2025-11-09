import { supabase } from './supabase';

export async function saveOCR(data: {
  text: string;
  date: string;
  total: number;
  cui?: string;
  iban?: string;
  tva?: number;
}) {
  const { error } = await supabase.from('invoices').insert([data]);
  if (error) {
    console.error('Eroare la salvare:', error.message);
    throw error;
  }
}
