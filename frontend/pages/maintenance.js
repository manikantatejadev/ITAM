import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, CheckCircle2, Play, X, Search, Wrench, AlertTriangle, IndianRupee } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import { formatDate, formatINR } from '../utils/auth';

const TECHNICIANS = ['Rahul Verma', 'Bob Wilson', 'Arjun Patel'];

export default function MaintenancePage() {
  const [tickets, setTickets] = useState([]);
  const [assets, setAssets] = useState([]);
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ assetId: '', issue: '', priority: 'Medium', technician: 'Rahul Verma', notes: '' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [tRes, aRes] = await Promise.all([fetch('/api/maintenance'), fetch('/api/assets')]);
      const [tJson, aJson] = await Promise.all([tRes.json(), aRes.json()]);
      setTickets(Array.isArray(tJson) ? tJson : []);
      setAssets(Array.isArray(aJson) ? aJson : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const open = tickets.filter((t) => t.status === 'Open').length;
    const inProgress = tickets.filter((t) => t.status === 'In Progress').length;
    const resolved = tickets.filter((t) => t.status === 'Resolved').length;
    const totalCost = tickets.reduce((s, t) => s + Number(t.cost || 0), 0);
    return { open, inProgress, resolved, totalCost };
  }, [tickets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tickets.filter((t) => {
      if (filter !== 'all' && t.status !== filter) return false;
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
      if (!q) return true;
      return [t.id, t.assetId, t.assetName, t.issue, t.technician, t.notes].join(' ').toLowerCase().includes(q);
    });
  }, [tickets, filter, priorityFilter, query]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.assetId || !form.issue.trim()) return;
    setSaving(true);
    try {
      const res = await fetch('/api/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        setForm({ assetId: '', issue: '', priority: 'Medium', technician: 'Rahul Verma', notes: '' });
        loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/maintenance/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadData();
  };

  return (
    <AppShell
      title="Maintenance & Repairs"
      subtitle="Track hardware diagnostics, repairs, and service costs"
      onRefresh={loadData}
      actions={
        <button type="button" onClick={() => setModalOpen(true)} className="pg-btn-primary text-xs sm:text-sm">
          <Plus className="w-4 h-4" />
          Raise Ticket
        </button>
      }
    >
      <div className="space-y-5">
        {/* Search + Priority + Status Filters */}
        <div className="pg-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tickets by ID, asset, issue, or technician..."
                className="pg-input pl-10"
              />
            </div>
            <select
              className="pg-input sm:w-40"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'Open', 'In Progress', 'Resolved'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${filter === st
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-orange-50/60'
                  }`}
              >
                {st === 'all' ? 'All Tickets' : st}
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
                  <th className="py-3.5 px-4">Ticket</th>
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Issue</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Technician</th>
                  <th className="py-3.5 px-4">Reported</th>
                  <th className="py-3.5 px-4">Cost</th>
                  <th className="py-3.5 px-4 text-right">Workflow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-slate-500">Loading tickets...</td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-slate-500">No tickets match the current filters.</td>
                  </tr>
                ) : (
                  filtered.map((t) => (
                    <tr key={t.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-3.5 px-4 font-mono-code text-xs text-orange-600">{t.id}</td>
                      <td className="py-3.5 px-4">
                        <Link href={`/assets/${t.assetId}`} className="font-semibold text-slate-900 hover:text-orange-600">
                          {t.assetName}
                        </Link>
                        <div className="text-xs font-mono-code text-slate-500">{t.assetId}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 max-w-[240px]">
                        <div>{t.issue}</div>
                        {t.notes && <div className="text-xs text-slate-500 truncate">{t.notes}</div>}
                      </td>
                      <td className="py-3.5 px-4"><StatusBadge value={t.priority} /></td>
                      <td className="py-3.5 px-4"><StatusBadge value={t.status} /></td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{t.technician}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{formatDate(t.reportedDate)}</td>
                      <td className="py-3.5 px-4 font-mono-code text-xs text-slate-800">{formatINR(t.cost)}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {t.status === 'Open' && (
                            <button
                              type="button"
                              onClick={() => updateStatus(t.id, 'In Progress')}
                              className="pg-btn-ghost text-xs py-1 px-2.5"
                            >
                              <Play className="w-3.5 h-3.5" />
                              Start
                            </button>
                          )}
                          {t.status !== 'Resolved' && (
                            <button
                              type="button"
                              onClick={() => updateStatus(t.id, 'Resolved')}
                              className="pg-btn-primary text-xs py-1 px-2.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Resolve
                            </button>
                          )}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="pg-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Raise Maintenance Ticket</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Asset *</label>
                <select
                  className="pg-input"
                  value={form.assetId}
                  onChange={(e) => setForm((p) => ({ ...p, assetId: e.target.value }))}
                  required
                >
                  <option value="">Select asset...</option>
                  {assets.map((a) => (
                    <option key={a.id} value={a.id}>{a.name} ({a.id})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Issue Description *</label>
                <input
                  className="pg-input"
                  value={form.issue}
                  onChange={(e) => setForm((p) => ({ ...p, issue: e.target.value }))}
                  placeholder="Battery swelling / Fan noise"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
                  <select
                    className="pg-input"
                    value={form.priority}
                    onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Technician</label>
                  <select
                    className="pg-input"
                    value={form.technician}
                    onChange={(e) => setForm((p) => ({ ...p, technician: e.target.value }))}
                  >
                    {TECHNICIANS.map((tech) => <option key={tech} value={tech}>{tech}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
                <input
                  className="pg-input"
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Additional context"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="pg-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="pg-btn-primary">
                  {saving ? 'Submitting...' : 'Create Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
