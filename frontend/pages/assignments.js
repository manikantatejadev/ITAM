import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, RotateCcw, X, Search, ArrowLeftRight, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/auth';

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ assetId: '', employeeId: '', dueDate: '', notes: '' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [asgRes, astRes, empRes] = await Promise.all([
        fetch('/api/assignments'),
        fetch('/api/assets'),
        fetch('/api/employees'),
      ]);
      const [asgJson, astJson, empJson] = await Promise.all([asgRes.json(), astRes.json(), empRes.json()]);
      setAssignments(Array.isArray(asgJson) ? asgJson : []);
      setAssets(Array.isArray(astJson) ? astJson : []);
      setEmployees(Array.isArray(empJson) ? empJson : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const availableAssets = useMemo(
    () => assets.filter((a) => a.status === 'Available' || !a.assignedTo),
    [assets]
  );

  const insights = useMemo(() => {
    const active = assignments.filter((a) => a.status === 'Active').length;
    const overdue = assignments.filter((a) => a.status === 'Overdue').length;
    const returned = assignments.filter((a) => a.status === 'Returned').length;
    return { total: assignments.length, active, overdue, returned };
  }, [assignments]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assignments.filter((a) => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (!q) return true;
      return [a.id, a.assetName, a.assetTag, a.employeeName, a.notes].join(' ').toLowerCase().includes(q);
    });
  }, [assignments, statusFilter, query]);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!form.assetId || !form.employeeId) return;
    setSaving(true);
    try {
      const res = await fetch('/api/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        setForm({ assetId: '', employeeId: '', dueDate: '', notes: '' });
        loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleReturn = async (id) => {
    const res = await fetch(`/api/assignments/${id}/return`, { method: 'PUT' });
    if (res.ok) loadData();
  };

  return (
    <AppShell
      title="Assignments"
      subtitle="Issue hardware to employees and track returns"
      onRefresh={loadData}
      actions={
        <button type="button" onClick={() => setModalOpen(true)} className="pg-btn-primary text-xs sm:text-sm">
          <Plus className="w-4 h-4" />
          Assign Asset
        </button>
      }
    >
      <div className="space-y-5">
        {/* Search + Smart Status Tabs */}
        <div className="pg-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by assignment ID, asset, employee, or notes..."
              className="pg-input pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'Active', 'Overdue', 'Returned'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${statusFilter === st
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-orange-50/60'
                  }`}
              >
                {st === 'all' ? 'All Assignments' : st}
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
                  <th className="py-3.5 px-4">ID</th>
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Employee</th>
                  <th className="py-3.5 px-4">Assigned Date</th>
                  <th className="py-3.5 px-4">Due Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Notes</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-500">Loading assignments...</td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-500">No assignments match your filter.</td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr key={a.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-3.5 px-4 font-mono-code text-xs text-orange-600">{a.id}</td>
                      <td className="py-3.5 px-4">
                        <Link href={`/assets/${a.assetId}`} className="font-semibold text-slate-900 hover:text-orange-600">
                          {a.assetName}
                        </Link>
                        <div className="text-xs font-mono-code text-slate-500">{a.assetTag}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">{a.employeeName}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{formatDate(a.assignedDate)}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{formatDate(a.dueDate)}</td>
                      <td className="py-3.5 px-4"><StatusBadge value={a.status} /></td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 max-w-[220px] truncate">{a.notes || '—'}</td>
                      <td className="py-3.5 px-4 text-right">
                        {a.status !== 'Returned' && (
                          <button
                            type="button"
                            onClick={() => handleReturn(a.id)}
                            className="pg-btn-ghost text-xs py-1.5 px-2.5"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Return
                          </button>
                        )}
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
              <h2 className="text-lg font-bold text-slate-900">Assign Asset to Employee</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAssign} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Available Asset *</label>
                <select
                  className="pg-input"
                  value={form.assetId}
                  onChange={(e) => setForm((p) => ({ ...p, assetId: e.target.value }))}
                  required
                >
                  <option value="">Select asset...</option>
                  {availableAssets.map((ast) => (
                    <option key={ast.id} value={ast.id}>
                      {ast.name} ({ast.id})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Employee *</label>
                <select
                  className="pg-input"
                  value={form.employeeId}
                  onChange={(e) => setForm((p) => ({ ...p, employeeId: e.target.value }))}
                  required
                >
                  <option value="">Select employee...</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} · {emp.department}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Return Due Date (Optional)</label>
                <input
                  type="date"
                  className="pg-input"
                  value={form.dueDate}
                  onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
                <input
                  className="pg-input"
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Primary work laptop"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="pg-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="pg-btn-primary">
                  {saving ? 'Assigning...' : 'Confirm Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
