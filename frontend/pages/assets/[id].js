import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowLeft, Edit, Trash2, Wrench, ArrowLeftRight, QrCode, ShieldCheck } from 'lucide-react';
import AppShell from '../../components/AppShell';
import StatusBadge from '../../components/StatusBadge';
import AssetModal from '../../components/AssetModal';
import QrLabelModal from '../../components/QrLabelModal';
import { formatDate, formatINR } from '../../utils/auth';

export default function AssetDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [asset, setAsset] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const loadDetail = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [assetRes, empRes] = await Promise.all([fetch(`/api/assets/${id}`), fetch('/api/employees')]);
      if (!assetRes.ok) throw new Error('Not found');
      const [assetJson, empJson] = await Promise.all([assetRes.json(), empRes.json()]);
      setAsset(assetJson);
      setEmployees(Array.isArray(empJson) ? empJson : []);
    } catch {
      router.replace('/assets');
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const handleDelete = async () => {
    if (!asset || !window.confirm(`Delete ${asset.name} (${asset.id})?`)) return;
    const res = await fetch(`/api/assets/${asset.id}`, { method: 'DELETE' });
    if (res.ok) router.replace('/assets');
  };

  const handleVerify = async () => {
    if (!asset) return;
    const res = await fetch(`/api/assets/${asset.id}/verify`, { method: 'POST' });
    if (res.ok) loadDetail();
  };

  return (
    <AppShell
      title={asset ? asset.name : 'Asset Details'}
      subtitle={asset ? `${asset.id} · ${asset.category} · ${asset.location}` : 'Loading hardware record...'}
      onRefresh={loadDetail}
      actions={
        asset && (
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setQrOpen(true)} className="pg-btn-ghost text-xs">
              <QrCode className="w-4 h-4 text-orange-600" />
              QR Label
            </button>
            <button
              type="button"
              onClick={handleVerify}
              disabled={asset.verified}
              className="pg-btn-ghost text-xs"
            >
              <ShieldCheck className={`w-4 h-4 ${asset.verified ? 'text-emerald-600' : 'text-orange-600'}`} />
              {asset.verified ? 'Verified' : 'Verify'}
            </button>
            <button type="button" onClick={() => setEditOpen(true)} className="pg-btn-primary text-xs sm:text-sm">
              <Edit className="w-4 h-4" />
              Edit Asset
            </button>
            <button type="button" onClick={handleDelete} className="pg-btn-ghost text-xs text-rose-600 hover:text-rose-700">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )
      }
    >
      <div className="space-y-5">
        <Link href="/assets" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700">
          <ArrowLeft className="w-4 h-4" />
          Back to Assets Inventory
        </Link>

        {loading || !asset ? (
          <div className="pg-card p-8 text-center text-slate-500">Loading asset details...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="pg-card p-6 lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-mono-code text-blue-600">{asset.id}</span>
                  <h2 className="text-xl font-bold text-slate-900">{asset.name}</h2>
                </div>
                <StatusBadge value={asset.status} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                {[
                  ['Brand', asset.brand],
                  ['Model', asset.model],
                  ['Serial Number', asset.serial],
                  ['Category', asset.category],
                  ['Condition', asset.condition],
                  ['Assigned To', asset.assignedName || 'Unassigned'],
                  ['Department', asset.department],
                  ['Location', asset.location],
                  ['Vendor', asset.vendor],
                  ['Purchase Date', formatDate(asset.purchaseDate)],
                  ['Warranty Expiry', formatDate(asset.warrantyExpiry)],
                  ['Purchase Cost', formatINR(asset.cost)],
                ].map(([label, val]) => (
                  <div key={label} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] uppercase tracking-wider text-slate-500">{label}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5 truncate">{val || '—'}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="pg-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <ArrowLeftRight className="w-4 h-4 text-blue-600" />
                    Assignment History
                  </h3>
                  <Link href="/assignments" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
                    Manage
                  </Link>
                </div>
                {asset.history?.length ? (
                  <div className="space-y-2.5">
                    {asset.history.map((h) => (
                      <div key={h.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-semibold text-slate-900">{h.employeeId}</div>
                          <div className="text-slate-500">Assigned {formatDate(h.assignedDate)}</div>
                        </div>
                        <StatusBadge value={h.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">No assignment records yet.</div>
                )}
              </div>

              <div className="pg-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-amber-500" />
                    Maintenance Tickets
                  </h3>
                  <Link href="/maintenance" className="text-xs font-semibold text-blue-600 hover:text-blue-700">
                    Raise ticket
                  </Link>
                </div>
                {asset.tickets?.length ? (
                  <div className="space-y-2.5">
                    {asset.tickets.map((t) => (
                      <div key={t.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-code text-blue-600">{t.id}</span>
                          <StatusBadge value={t.status} />
                        </div>
                        <div className="text-slate-800 font-medium">{t.issue}</div>
                        <div className="text-slate-500">Tech: {t.technician} · {formatDate(t.reportedDate)}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">No maintenance tickets logged.</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <AssetModal
        open={editOpen}
        initialAsset={asset}
        employees={employees}
        onClose={() => setEditOpen(false)}
        onSaved={() => {
          setEditOpen(false);
          loadDetail();
        }}
      />
      <QrLabelModal open={qrOpen} asset={asset} onClose={() => setQrOpen(false)} />
    </AppShell>
  );
}
