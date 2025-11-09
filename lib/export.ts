export function exportToCSV(data: Array<Record<string, unknown>>) {
  if (data.length === 0) return '';
  const header = Object.keys(data[0]).join(',');
  const rows = data.map(row => Object.values(row).join(',')).join('\n');
  return `${header}\n${rows}`;
}
