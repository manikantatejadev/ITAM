import { useCallback, useEffect, useMemo, useState } from 'react';
import { Edit, X, Search, KeyRound, IndianRupee, AlertTriangle, CheckCircle2 } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import { daysUntil, formatDate, formatINR, shortINR } from '../utils/auth';

export default function LicensesPage() {
  const [licenses, setLicenses] = useState([]);
  const [query, setQuery] = useState('');
  const [smartFilter, setSmartFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ seats: 0, used: 0, renewalDate: '', annualCost: 0, status: 'Active' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/licenses');
      const data = await res.json();
      setLicenses(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const totalSpend = licenses.reduce((s, l) => s + Number(l.annualCost || 0), 0);
    const totalSeats = licenses.reduce((s, l) => s + Number(l.seats || 0), 0);
    const usedSeats = licenses.reduce((s, l) => s + Number(l.used || 0), 0);
    const expiringSoon = licenses.filter((l) => l.status === 'Expiring Soon' || daysUntil(l.renewalDate) <= 45).length;
    const utilPct = totalSeats ? Math.round((usedSeats / totalSeats) * 100) : 0;
    return { totalSpend, utilPct, expiringSoon, count: licenses.length };
  }, [licenses]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return licenses.filter((l) => {
      const pct = l.seats ? (l.used / l.seats) * 100 : 0;
      if (smartFilter === 'expiring' && l.status !== 'Expiring Soon' && daysUntil(l.renewalDate) > 45) return false;
      if (smartFilter === 'highUtil' && pct < 85) return false;
      if (!q) return true;
      return [l.id, l.name, l.vendor, l.owner].join(' ').toLowerCase().includes(q);
    });
  }, [licenses, query, smartFilter]);

  const openEdit = (lic) => {
    setEditing(lic);
    setForm({
      seats: lic.seats,
      used: lic.used,
      renewalDate: lic.renewalDate,
      annualCost: lic.annualCost,
      status: lic.status,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/licenses/${editing.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seats: Number(form.seats),
          used: Number(form.used),
          renewalDate: form.renewalDate,
          annualCost: Number(form.annualCost),
          status: form.status,
        }),
      });
      if (res.ok) {
        setEditing(null);
        loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell
      title="Software Licenses"
      subtitle="Manage SaaS subscriptions, seat utilization, and renewal dates"
      onRefresh={loadData}
    >
      <div className="space-y-5">
        {/* Search + Smart Filters */}
        <div className="pg-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              className="pg-input pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search licenses by name, vendor, or owner..."
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Licenses' },
              { id: 'expiring', label: 'Expiring <45d' },
              { id: 'highUtil', label: 'High Utilization (≥85%)' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSmartFilter(chip.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${smartFilter === chip.id
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-orange-50/60'
                  }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="pg-card p-8 text-center text-slate-500">Loading licenses...</div>
        ) : (
          <div className="max-h-[540px] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((lic) => {
                const pct = lic.seats ? Math.min(100, Math.round((lic.used / lic.seats) * 100)) : 0;
                const days = daysUntil(lic.renewalDate);
                return (
                  <div key={lic.id} className="pg-card pg-card-hover p-5 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono-code text-orange-600">{lic.id}</span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">{lic.name}</h3>
                        <div className="text-xs text-slate-500">{lic.vendor} · Owner: {lic.owner}</div>
                      </div>
                      <StatusBadge value={lic.status} />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-600 font-medium">Seat Utilization</span>
                        <span className="font-mono-code text-slate-900 font-semibold">
                          {lic.used} / {lic.seats} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${pct > 90 ? 'bg-rose-500' : 'bg-gradient-to-r from-yellow-400 to-orange-500'
                            }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <div className="text-slate-500">Annual Spend</div>
                        <div className="font-mono-code font-semibold text-slate-900">{formatINR(lic.annualCost)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-500">Renewal ({days}d)</div>
                        <div className="font-semibold text-slate-800">{formatDate(lic.renewalDate)}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEdit(lic)}
                        className="p-2 rounded-lg text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                        title="Edit license"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="pg-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Edit {editing.name}</h2>
              <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Total Seats</label>
                  <input
                    type="number"
                    className="pg-input font-mono-code"
                    value={form.seats}
                    onChange={(e) => setForm((p) => ({ ...p, seats: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Used Seats</label>
                  <input
                    type="number"
                    className="pg-input font-mono-code"
                    value={form.used}
                    onChange={(e) => setForm((p) => ({ ...p, used: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Renewal Date</label>
                  <input
                    type="date"
                    className="pg-input"
                    value={form.renewalDate}
                    onChange={(e) => setForm((p) => ({ ...p, renewalDate: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    className="pg-input"
                    value={form.status}
                    onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                  >
                    <option value="Active">Active</option>
                    <option value="Expiring Soon">Expiring Soon</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Annual Cost (INR)</label>
                <input
                  type="number"
                  className="pg-input font-mono-code"
                  value={form.annualCost}
                  onChange={(e) => setForm((p) => ({ ...p, annualCost: e.target.value }))}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditing(null)} className="pg-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="pg-btn-primary">
                  {saving ? 'Saving...' : 'Save License'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
