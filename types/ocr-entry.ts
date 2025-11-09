export interface OCREntry {
  id: string;
  text: string;
  date: string;
  total: number;
  cui?: string;
  iban?: string;
  tva?: number;
}
