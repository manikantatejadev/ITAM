import { useState } from 'react';
import Link from 'next/link';
import { Upload, Download, CheckCircle2, ArrowRight } from 'lucide-react';
import AppShell from '../components/AppShell';

const TEMPLATE_CSV = [
  'AssetName,SerialNumber,Category,Manufacturer,Model,Status,Location,Department,PurchasePrice,WarrantyExpiry',
  'Dell Latitude 5440,DNL-5440-901,Laptop,Dell,Latitude 5440,Available,Hyderabad HQ,Engineering,88000,2028-06-30',
  'Apple Studio Display,ASD-27-402,Monitor,Apple,Studio Display,Available,Bengaluru Office,Design,159900,2028-08-15',
].join('\n');

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const parseLine = (line) => {
    const out = [];
    let cur = '';
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"') {
          if (line[i + 1] === '"') {
            cur += '"';
            i += 1;
          } else {
            quoted = false;
          }
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ',') {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };
  const headers = parseLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = parseLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = vals[i] || '';
    });
    return row;
  });
}

export default function ImportPage() {
  const [csvText, setCsvText] = useState(TEMPLATE_CSV);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const parsedRows = parseCsv(csvText);

  const downloadTemplate = () => {
    const blob = new Blob([TEMPLATE_CSV], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'progience-itam-import-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCsvText(String(ev.target?.result || ''));
      setResult(null);
      setError('');
    };
    reader.readAsText(file);
  };

  const handleImport = async () => {
    if (!parsedRows.length) {
      setError('Please provide at least one valid CSV data row.');
      return;
    }
    setImporting(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/assets/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows: parsedRows }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Import failed');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <AppShell
      title="Bulk CSV Import"
      subtitle="Onboard multiple hardware assets from a CSV spreadsheet"
      actions={
        <button type="button" onClick={downloadTemplate} className="pg-btn-ghost text-xs">
          <Download className="w-4 h-4" />
          Download Template
        </button>
      }
    >
      <div className="space-y-6">
        <div className="pg-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">Upload or Paste CSV</h2>
              <p className="text-xs text-gray-500">Supports AssetName, SerialNumber, Category, Manufacturer, Model, Status, Location, Department, PurchasePrice, WarrantyExpiry</p>
            </div>
            <label className="pg-btn-ghost text-xs cursor-pointer">
              <Upload className="w-4 h-4" />
              Choose CSV File
              <input type="file" accept=".csv,text/csv" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          <textarea
            rows={6}
            className="pg-input font-mono-code text-xs"
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
          />

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {error}
            </div>
          )}

          {result && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Successfully imported {result.importedCount} asset{result.importedCount === 1 ? '' : 's'} into inventory.
              </div>
              <Link href="/assets" className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1">
                View Assets <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-gray-500">{parsedRows.length} row(s) ready to import</span>
            <button type="button" onClick={handleImport} disabled={importing || parsedRows.length === 0} className="pg-btn-primary">
              <Upload className="w-4 h-4" />
              {importing ? 'Importing...' : `Import ${parsedRows.length} Assets`}
            </button>
          </div>
        </div>

        {parsedRows.length > 0 && (
          <div className="pg-card overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-200 bg-gray-50 text-xs font-bold text-gray-700">
              Preview ({parsedRows.length} rows)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 bg-gray-50/60">
                    <th className="py-2.5 px-4">Asset Name</th>
                    <th className="py-2.5 px-4">Serial</th>
                    <th className="py-2.5 px-4">Category</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-4">Location</th>
                    <th className="py-2.5 px-4">Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {parsedRows.slice(0, 10).map((r, i) => (
                    <tr key={i}>
                      <td className="py-2.5 px-4 font-semibold text-gray-900">{r.AssetName || r.name || '—'}</td>
                      <td className="py-2.5 px-4 font-mono-code text-gray-600">{r.SerialNumber || r.serial || '—'}</td>
                      <td className="py-2.5 px-4 text-gray-600">{r.Category || r.category || 'Laptop'}</td>
                      <td className="py-2.5 px-4 text-gray-600">{r.Status || r.status || 'Available'}</td>
                      <td className="py-2.5 px-4 text-gray-600">{r.Location || r.location || 'Hyderabad HQ'}</td>
                      <td className="py-2.5 px-4 text-gray-600">{r.Department || r.department || 'IT Support'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
