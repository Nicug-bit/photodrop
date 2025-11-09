export function parseInvoice(text: string) {
  return {
    cui: extractCUI(text),
    iban: extractIBAN(text),
    total: extractTotal(text),
    tva: extractTVA(text),
    produse: extractProduse(text),
    data: extractData(text),
    firma: extractFirma(text)
  };
}

// 🔍 CUI
function extractCUI(text: string): string | null {
  const match = text.match(/CUI[:\s]*([0-9]{6,})/i);
  return match ? match[1] : null;
}

// 💳 IBAN
function extractIBAN(text: string): string | null {
  const match = text.match(/\bRO[0-9]{2}[A-Z0-9]{4}[0-9A-Z]{16}\b/i);
  return match ? match[0] : null;
}

// 💰 Total
function extractTotal(text: string): string | null {
  const match = text.match(/Total(?: general)?[:\s]*([0-9\.,]+)\s*RON/i);
  return match ? match[1] : null;
}

// 🧾 TVA
function extractTVA(text: string): string | null {
  const match = text.match(/TVA[:\s]*([0-9\.,]+)\s*RON/i);
  return match ? match[1] : null;
}

// 📦 Produse
function extractProduse(text: string): string[] {
  const lines = text.split('\n').map(l => l.trim());
  return lines.filter(line =>
    /^\d+\s+[A-Z0-9\s\-]+.*\s+[0-9]+\s+[0-9\.,]+\s+[0-9\.,]+/.test(line)
  );
}

// 📅 Data
function extractData(text: string): string | null {
  const match = text.match(/\b(20\d{2}[-\/\.]\d{1,2}[-\/\.]\d{1,2})\b/);
  return match ? match[1] : null;
}

// 🏢 Firma
function extractFirma(text: string): string | null {
  const match = text.match(/SC\s+([A-ZȘȚĂÎÂ\s]+)\s+SRL/i);
  return match ? match[1]?.trim() : null;
}
