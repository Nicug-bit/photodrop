interface InvoiceEntry {
  total: number;
  // add other properties if needed
}

export function getStats(entries: InvoiceEntry[]) {
  const totalInvoices = entries.length;
  const avgTotal = entries.reduce((sum, e) => sum + e.total, 0) / totalInvoices;
  return { totalInvoices, avgTotal };
}
