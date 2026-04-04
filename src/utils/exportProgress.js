function downloadBlob(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function exportProgressJson(payload) {
  downloadBlob(JSON.stringify(payload, null, 2), 'esus-progress.json', 'application/json;charset=utf-8;');
}

export function exportProgressCsv(rows) {
  const header = ['id', 'fase', 'curso', 'horas', 'status', 'checklistPercent', 'link'];
  const csvLines = [header.join(',')];

  rows.forEach((row) => {
    const line = [row.id, row.phase, row.title, row.hours, row.status, row.checklistPercent, row.link]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(',');
    csvLines.push(line);
  });

  downloadBlob(csvLines.join('\n'), 'esus-progress.csv', 'text/csv;charset=utf-8;');
}
