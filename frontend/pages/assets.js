import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Plus,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  QrCode,
  Sparkles,
  IndianRupee,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import AssetModal from '../components/AssetModal';
import ScanAssetModal from '../components/ScanAssetModal';
import QrLabelModal from '../components/QrLabelModal';
import { daysUntil, formatDate, formatINR, shortINR } from '../utils/auth';

const CATEGORIES = ['all', 'Laptop', 'Desktop', 'Monitor', 'Printer', 'Server', 'Network', 'Mobile', 'Peripheral'];
const STATUSES = ['all', 'In Use', 'Available', 'Under Maintenance', 'Retired'];
const SMART_CHIPS = [
  { id: 'all', label: 'All Assets' },
  { id: 'expiring', label: 'Expiring <90d' },
  { id: 'unverified', label: 'Unverified' },
  { id: 'highValue', label: 'High Value (≥₹1L)' },
  { id: 'unassigned', label: 'Unassigned' },
];

export default function AssetsPage() {
  const router = useRouter();
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [smartFilter, setSmartFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [scanOpen, setScanOpen] = useState(false);
  const [qrAsset, setQrAsset] = useState(null);

  useEffect(() => {
    if (router.query.q) {
      setQuery(String(router.query.q));
    }
  }, [router.query.q]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [assetsRes, empRes] = await Promise.all([fetch('/api/assets'), fetch('/api/employees')]);
      const [assetsJson, empJson] = await Promise.all([assetsRes.json(), empRes.json()]);
      setAssets(Array.isArray(assetsJson) ? assetsJson : []);
      setEmployees(Array.isArray(empJson) ? empJson : []);
    } catch (err) {
      console.error('Error loading assets:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const totalVal = assets.reduce((s, a) => s + Number(a.cost || 0), 0);
    const availableCount = assets.filter((a) => a.status === 'Available').length;
    const expiringCount = assets.filter((a) => {
      const d = daysUntil(a.warrantyExpiry);
      return d >= 0 && d <= 90;
    }).length;
    const unverifiedCount = assets.filter((a) => !a.verified).length;
    return { totalVal, availableCount, expiringCount, unverifiedCount };
  }, [assets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = assets.filter((a) => {
      if (category !== 'all' && a.category !== category) return false;
      if (status !== 'all' && a.status !== status) return false;
      if (smartFilter === 'expiring') {
        const d = daysUntil(a.warrantyExpiry);
        if (d < 0 || d > 90) return false;
      } else if (smartFilter === 'unverified' && a.verified) {
        return false;
      } else if (smartFilter === 'highValue' && Number(a.cost || 0) < 100000) {
        return false;
      } else if (smartFilter === 'unassigned' && a.assignedTo) {
        return false;
      }
      if (!q) return true;
      return [a.id, a.name, a.serial, a.brand, a.model, a.assignedName, a.department, a.location]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (sortBy === 'costDesc') {
      return [...list].sort((a, b) => Number(b.cost || 0) - Number(a.cost || 0));
    }
    if (sortBy === 'warrantyAsc') {
      return [...list].sort((a, b) => new Date(a.warrantyExpiry) - new Date(b.warrantyExpiry));
    }
    return list;
  }, [assets, query, category, status, smartFilter, sortBy]);

  const handleDelete = async (asset) => {
    if (!window.confirm(`Remove ${asset.name} (${asset.id}) from inventory?`)) return;
    try {
      const res = await fetch(`/api/assets/${asset.id}`, { method: 'DELETE' });
      if (res.ok) {
        setAssets((prev) => prev.filter((a) => a.id !== asset.id));
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Name', 'Category', 'Brand', 'Serial', 'Status', 'Assigned To', 'Department', 'Location', 'Cost', 'Warranty Expiry'];
    const rows = filtered.map((a) => [
      a.id,
      a.name,
      a.category,
      a.brand,
      a.serial,
      a.status,
      a.assignedName || 'Unassigned',
      a.department,
      a.location,
      a.cost,
      a.warrantyExpiry,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'progience-assets.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell
      title="Assets Inventory"
      subtitle={`${filtered.length} of ${assets.length} hardware assets shown`}
      onRefresh={loadData}
      actions={
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setScanOpen(true)} className="pg-btn-ghost text-xs">
            <QrCode className="w-4 h-4 text-orange-600" />
            <span className="hidden sm:inline">Scan Asset</span>
          </button>
          <button type="button" onClick={handleExportCsv} className="pg-btn-ghost text-xs">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setEditingAsset(null);
              setModalOpen(true);
            }}
            className="pg-btn-primary text-xs sm:text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Asset
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Search + Smart Filters */}
        <div className="pg-card p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by asset ID, name, serial, assignee, or location..."
                className="pg-input pl-10"
              />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="pg-input md:w-40">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Categories' : c}
                </option>
              ))}
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="pg-input md:w-44">
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'all' ? 'All Statuses' : s}
                </option>
              ))}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="pg-input md:w-44">
              <option value="default">Sort: Default</option>
              <option value="costDesc">Highest Cost</option>
              <option value="warrantyAsc">Warranty Soonest</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 inline-flex items-center gap-1 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              Smart Filters:
            </span>
            {SMART_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSmartFilter(chip.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${smartFilter === chip.id
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-orange-500 shadow-xs'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-orange-50/70'
                  }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Sticky-Header Table */}
        <div className="pg-card overflow-hidden">
          <div className="overflow-auto max-h-[520px]">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-gray-50 shadow-[0_1px_0_0_#e5e7eb]">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Serial</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Assigned To</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Cost</th>
                  <th className="py-3.5 px-4">Warranty</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-slate-500">
                      Loading assets...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-slate-500">
                      No assets match the current filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((asset) => (
                    <tr key={asset.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <Link href={`/assets/${asset.id}`} className="font-semibold text-slate-900 hover:text-orange-600 transition-colors block">
                          {asset.name}
                        </Link>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-mono-code text-orange-600">{asset.id}</span>
                          {asset.verified && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Verified
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{asset.category}</td>
                      <td className="py-3.5 px-4 font-mono-code text-xs text-slate-600">{asset.serial}</td>
                      <td className="py-3.5 px-4">
                        <StatusBadge value={asset.status} />
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 font-medium">{asset.assignedName || 'Unassigned'}</div>
                        <div className="text-xs text-slate-500">{asset.department}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs">{asset.location}</td>
                      <td className="py-3.5 px-4 font-mono-code text-xs text-slate-800">{formatINR(asset.cost)}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{formatDate(asset.warrantyExpiry)}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setQrAsset(asset)}
                            title="QR Label"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                          <Link
                            href={`/assets/${asset.id}`}
                            title="View details"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingAsset(asset);
                              setModalOpen(true);
                            }}
                            title="Edit asset"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(asset)}
                            title="Delete asset"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AssetModal
        open={modalOpen}
        initialAsset={editingAsset}
        employees={employees}
        onClose={() => setModalOpen(false)}
        onSaved={() => {
          setModalOpen(false);
          loadData();
        }}
      />
      <ScanAssetModal open={scanOpen} onClose={() => setScanOpen(false)} onVerified={loadData} />
      <QrLabelModal open={Boolean(qrAsset)} asset={qrAsset} onClose={() => setQrAsset(null)} />
    </AppShell>
  );
}
