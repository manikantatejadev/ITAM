import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';
import AppShell from '../components/AppShell';
import { formatDate, formatINR, shortINR } from '../utils/auth';

export default function ReportsPage() {
  const [stats, setStats] = useState(null);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, aRes] = await Promise.all([fetch('/api/stats'), fetch('/api/assets')]);
      const [sJson, aJson] = await Promise.all([sRes.json(), aRes.json()]);
      setStats(sJson);
      setAssets(Array.isArray(aJson) ? aJson : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const exportFullReport = () => {
    const headers = ['ID', 'Name', 'Category', 'Department', 'Status', 'Cost', 'Warranty Expiry'];
    const rows = assets.map((a) => [a.id, a.name, a.category, a.department, a.status, a.cost, a.warrantyExpiry]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'progience-itam-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell
      title="Reports & Compliance"
      subtitle="Department distribution, valuation, and warranty audit"
      onRefresh={loadData}
      actions={
        <button type="button" onClick={exportFullReport} className="pg-btn-primary text-xs sm:text-sm">
          <Download className="w-4 h-4" />
          Export Report CSV
        </button>
      }
    >
      {loading || !stats ? (
        <div className="pg-card p-8 text-center text-slate-500">Generating report...</div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="pg-card p-5">
              <h2 className="text-base font-bold text-slate-900 mb-4">Assets by Department</h2>
              <div className="space-y-3">
                {(stats.byDepartment || []).map((d) => (
                  <div key={d.label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">{d.label}</span>
                    <span className="font-mono-code text-blue-600 font-semibold">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pg-card p-5">
              <h2 className="text-base font-bold text-slate-900 mb-4">Upcoming Warranty Expirations</h2>
              <div className="space-y-2">
                {(stats.expiringSoon || []).map((w) => (
                  <Link
                    key={w.id}
                    href={`/assets/${w.id}`}
                    className="flex items-center justify-between text-sm hover:bg-slate-50 px-2 py-1.5 -mx-2 rounded-lg"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">{w.name}</div>
                      <div className="text-xs text-slate-500">{w.id} · {w.assignedTo}</div>
                    </div>
                    <span className="font-mono-code text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {formatDate(w.date)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
