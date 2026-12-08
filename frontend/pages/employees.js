import { useCallback, useEffect, useMemo, useState } from 'react';
import { UserPlus, Search, Mail, MapPin, Laptop, X, Users, CheckCircle2, LayoutGrid, List } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';

const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'Operations', 'Finance', 'HR', 'IT Support', 'Sales'];
const LOCATIONS = ['Hyderabad HQ', 'Bengaluru Office', 'Chennai Office', 'Pune Office', 'Remote'];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [assetFilter, setAssetFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', department: 'Engineering', role: '', location: 'Hyderabad HQ' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/employees');
      const data = await res.json();
      setEmployees(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const active = employees.filter((e) => e.status === 'Active').length;
    const withAssets = employees.filter((e) => (e.assetCount || 0) > 0).length;
    const uniqueLocations = new Set(employees.map((e) => e.location)).size;
    return { total: employees.length, active, withAssets, uniqueLocations };
  }, [employees]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter((e) => {
      if (deptFilter !== 'all' && e.department !== deptFilter) return false;
      if (assetFilter === 'assigned' && !(e.assetCount > 0)) return false;
      if (assetFilter === 'unassigned' && (e.assetCount || 0) > 0) return false;
      if (!q) return true;
      return [e.id, e.name, e.email, e.role, e.department, e.location].join(' ').toLowerCase().includes(q);
    });
  }, [employees, query, deptFilter, assetFilter]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSaving(true);
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        setForm({ name: '', email: '', department: 'Engineering', role: '', location: 'Hyderabad HQ' });
        loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell
      title="Employees Directory"
      subtitle={`${filtered.length} team members across Progience offices`}
      onRefresh={loadData}
      actions={
        <button type="button" onClick={() => setModalOpen(true)} className="pg-btn-primary text-xs sm:text-sm">
          <UserPlus className="w-4 h-4" />
          Add Employee
        </button>
      }
    >
      <div className="space-y-5">
        {/* Search + Smart Filters + View Toggle */}
        <div className="pg-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                className="pg-input pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search employees by name, email, role, or location..."
              />
            </div>
            <select className="pg-input sm:w-44" value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              <option value="all">All Departments</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select className="pg-input sm:w-44" value={assetFilter} onChange={(e) => setAssetFilter(e.target.value)}>
              <option value="all">All Asset Counts</option>
              <option value="assigned">Has Assigned Assets</option>
              <option value="unassigned">No Assets Assigned</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${viewMode === 'grid' ? 'bg-white text-orange-600 shadow-xs' : 'text-gray-600'
                }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${viewMode === 'table' ? 'bg-white text-orange-600 shadow-xs' : 'text-gray-600'
                }`}
            >
              <List className="w-3.5 h-3.5" /> Table
            </button>
          </div>
        </div>

        {loading ? (
          <div className="pg-card p-8 text-center text-slate-500">Loading directory...</div>
        ) : viewMode === 'grid' ? (
          <div className="max-h-[540px] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((emp) => (
                <div key={emp.id} className="pg-card pg-card-hover p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold text-sm text-white shrink-0">
                        {emp.initials || emp.name?.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">{emp.name}</div>
                        <div className="text-xs text-slate-500 truncate">{emp.role} · {emp.department}</div>
                      </div>
                    </div>
                    <StatusBadge value={emp.status} />
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2 truncate">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{emp.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{emp.location}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono-code text-orange-600">{emp.id}</span>
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                      <Laptop className="w-3.5 h-3.5 text-orange-500" />
                      {emp.assetCount || 0} asset{emp.assetCount === 1 ? '' : 's'} assigned
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="pg-card overflow-hidden">
            <div className="overflow-auto max-h-[520px]">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 z-10 bg-gray-50 shadow-[0_1px_0_0_#e5e7eb]">
                  <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Employee</th>
                    <th className="py-3.5 px-4">Role &amp; Dept</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Assigned Assets</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filtered.map((emp) => (
                    <tr key={emp.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{emp.name}</div>
                        <div className="text-xs font-mono-code text-orange-600">{emp.id}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{emp.role} · {emp.department}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{emp.email}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{emp.location}</td>
                      <td className="py-3.5 px-4"><StatusBadge value={emp.status} /></td>
                      <td className="py-3.5 px-4 text-right font-mono-code text-xs font-semibold text-slate-800">{emp.assetCount || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="pg-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Add Employee</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  className="pg-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
                <input
                  type="email"
                  className="pg-input"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="name@progience.com"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                  <select
                    className="pg-input"
                    value={form.department}
                    onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                  >
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                  <select
                    className="pg-input"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                  >
                    {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Role / Title</label>
                <input
                  className="pg-input"
                  value={form.role}
                  onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  placeholder="Software Engineer"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="pg-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="pg-btn-primary">
                  {saving ? 'Adding...' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
