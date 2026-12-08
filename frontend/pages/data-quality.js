import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, AlertTriangle, CheckCircle2, Copy, Clock } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/auth';

export default function DataQualityPage() {
  const [report, setReport] = useState(null);
  const [section, setSection] = useState('unverified');
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/data-quality');
      const data = await res.json();
      setReport(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleVerify = async (id) => {
    setVerifyingId(id);
    try {
      const res = await fetch(`/api/assets/${id}/verify`, { method: 'POST' });
      if (res.ok) await loadData();
    } finally {
      setVerifyingId(null);
    }
  };

  const tabs = report
    ? [
      { id: 'unverified', label: `Unverified (${report.unverified?.length || 0})` },
      { id: 'unassigned', label: `Unassigned (${report.unassigned?.length || 0})` },
      { id: 'expiredWarranty', label: `Expired Warranty (${report.expiredWarranty?.length || 0})` },
      { id: 'duplicateSerials', label: `Duplicate Serials (${report.duplicateSerials?.length || 0})` },
      { id: 'missingSerial', label: `Missing Serial (${report.missingSerial?.length || 0})` },
    ]
    : [];

  const activeRows = report ? report[section] || [] : [];

  return (
    <AppShell
      title="Data Quality & Verification"
      subtitle="Audit unverified assets, missing serials, duplicates, and expired warranties"
      onRefresh={loadData}
    >
      {loading || !report ? (
        <div className="pg-card p-8 text-center text-gray-500">Running data quality audit...</div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${section === t.id
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-orange-50/60'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="pg-card overflow-hidden">
            {activeRows.length === 0 ? (
              <div className="p-8 text-center text-sm text-emerald-700 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                All clear — no issues found in this category.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500 bg-gray-50">
                      <th className="py-3.5 px-4">Asset</th>
                      <th className="py-3.5 px-4">Serial</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Assigned To</th>
                      <th className="py-3.5 px-4">Location</th>
                      <th className="py-3.5 px-4">Warranty</th>
                      <th className="py-3.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {activeRows.map((a) => (
                      <tr key={a.id} className="hover:bg-gray-50">
                        <td className="py-3.5 px-4">
                          <Link href={`/assets/${a.id}`} className="font-semibold text-gray-900 hover:text-orange-600 block">
                            {a.name}
                          </Link>
                          <span className="text-xs font-mono-code text-orange-600">{a.id}</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono-code text-xs text-gray-600">{a.serial || '—'}</td>
                        <td className="py-3.5 px-4"><StatusBadge value={a.status} /></td>
                        <td className="py-3.5 px-4 text-xs text-gray-700">{a.assignedName || 'Unassigned'}</td>
                        <td className="py-3.5 px-4 text-xs text-gray-600">{a.location}</td>
                        <td className="py-3.5 px-4 text-xs text-gray-600">{formatDate(a.warrantyExpiry)}</td>
                        <td className="py-3.5 px-4 text-right">
                          {!a.verified ? (
                            <button
                              type="button"
                              onClick={() => handleVerify(a.id)}
                              disabled={verifyingId === a.id}
                              className="pg-btn-primary text-xs py-1.5 px-3"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {verifyingId === a.id ? 'Verifying...' : 'Verify'}
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-emerald-600">Verified</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
