import { NextResponse } from 'next/server';
import { processOCR } from '@/lib/ocr';

export async function POST() {
  // const file = formData.get('file') as File;
  const result = await processOCR();
  return NextResponse.json(result);
}
