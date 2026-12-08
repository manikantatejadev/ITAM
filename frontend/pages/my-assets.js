import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, QrCode, Wrench, Eye, Search } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import QrLabelModal from '../components/QrLabelModal';
import { formatDate, getStoredAuth } from '../utils/auth';

export default function MyAssetsPage() {
  const [user, setUser] = useState(null);
  const [assets, setAssets] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [qrAsset, setQrAsset] = useState(null);
  const [ackingId, setAckingId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const authUser = getStoredAuth().user;
      setUser(authUser);
      const [astRes, asgRes] = await Promise.all([fetch('/api/assets'), fetch('/api/assignments')]);
      const [astJson, asgJson] = await Promise.all([astRes.json(), asgRes.json()]);
      setAssets(Array.isArray(astJson) ? astJson : []);
      setAssignments(Array.isArray(asgJson) ? asgJson : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const myAssets = useMemo(() => {
    const empId = user?.employeeId;
    const base = empId ? assets.filter((a) => a.assignedTo === empId) : assets;
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((a) => [a.id, a.name, a.serial, a.category, a.location].join(' ').toLowerCase().includes(q));
  }, [assets, user, query]);

  const assignmentByAsset = useMemo(() => {
    const map = new Map();
    assignments.forEach((asg) => {
      if (asg.employeeId === user?.employeeId && asg.status !== 'Returned' && !map.has(asg.assetId)) {
        map.set(asg.assetId, asg);
      }
    });
    return map;
  }, [assignments, user]);

  const handleAcknowledge = async (assignmentId) => {
    setAckingId(assignmentId);
    try {
      const res = await fetch(`/api/assignments/${assignmentId}/acknowledge`, { method: 'PUT' });
      if (res.ok) await loadData();
    } finally {
      setAckingId(null);
    }
  };

  return (
    <AppShell
      title="My IT Assets"
      subtitle={`Devices assigned to ${user?.name || 'you'} (${myAssets.length} active)`}
      onRefresh={loadData}
      actions={
        <Link href="/maintenance" className="pg-btn-primary text-xs sm:text-sm">
          <Wrench className="w-4 h-4" />
          Report Issue
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="pg-card p-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              className="pg-input pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your devices by name, asset ID, or serial..."
            />
          </div>
        </div>

        <div className="pg-card overflow-hidden">
          <div className="overflow-auto max-h-[540px]">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-gray-50 shadow-[0_1px_0_0_#e5e7eb]">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Serial</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Warranty</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Acknowledgment</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-500">Loading your assigned assets...</td>
                  </tr>
                ) : myAssets.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-500">No IT assets are currently assigned to you.</td>
                  </tr>
                ) : (
                  myAssets.map((a) => {
                    const asg = assignmentByAsset.get(a.id);
                    return (
                      <tr key={a.id} className="hover:bg-orange-50/30 transition-colors">
                        <td className="py-3.5 px-4">
                          <Link href={`/assets/${a.id}`} className="font-semibold text-gray-900 hover:text-orange-600 block">
                            {a.name}
                          </Link>
                          <span className="text-xs font-mono-code text-orange-600">{a.id}</span>
                        </td>
                        <td className="py-3.5 px-4 text-gray-600">{a.category}</td>
                        <td className="py-3.5 px-4 font-mono-code text-xs text-gray-600">{a.serial}</td>
                        <td className="py-3.5 px-4 text-xs text-gray-600">{a.location}</td>
                        <td className="py-3.5 px-4 text-xs text-gray-600">{formatDate(a.warrantyExpiry)}</td>
                        <td className="py-3.5 px-4"><StatusBadge value={a.status} /></td>
                        <td className="py-3.5 px-4">
                          {asg?.acknowledged ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Acknowledged
                            </span>
                          ) : asg ? (
                            <button
                              type="button"
                              onClick={() => handleAcknowledge(asg.id)}
                              disabled={ackingId === asg.id}
                              className="pg-btn-primary text-xs py-1 px-3"
                            >
                              {ackingId === asg.id ? 'Saving...' : 'Acknowledge'}
                            </button>
                          ) : (
                            <span className="text-xs text-gray-400">—</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => setQrAsset(a)}
                              title="QR Label"
                              className="p-1.5 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50"
                            >
                              <QrCode className="w-4 h-4" />
                            </button>
                            <Link
                              href={`/assets/${a.id}`}
                              title="View details"
                              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <QrLabelModal open={Boolean(qrAsset)} asset={qrAsset} onClose={() => setQrAsset(null)} />
    </AppShell>
  );
}
