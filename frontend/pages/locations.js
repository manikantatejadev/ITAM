import { useCallback, useEffect, useMemo, useState } from 'react';
import { MapPin, Plus, Edit, Trash2, Laptop, X, Search, CheckCircle2, Building2 } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';

const LOCATION_TYPES = ['Site', 'Building', 'Floor', 'Room', 'Storage', 'Data Center', 'Other'];

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', type: 'Site', address: '', isActive: true });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/locations');
      const data = await res.json();
      setLocations(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const active = locations.filter((l) => l.isActive).length;
    const totalAssets = locations.reduce((s, l) => s + Number(l.assetCount || 0), 0);
    const topSite = [...locations].sort((a, b) => (b.assetCount || 0) - (a.assetCount || 0))[0]?.name || '—';
    return { total: locations.length, active, totalAssets, topSite };
  }, [locations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return locations.filter((l) => {
      if (typeFilter !== 'all' && l.type !== typeFilter) return false;
      if (!q) return true;
      return [l.id, l.name, l.type, l.address].join(' ').toLowerCase().includes(q);
    });
  }, [locations, query, typeFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', type: 'Site', address: '', isActive: true });
    setModalOpen(true);
  };

  const openEdit = (loc) => {
    setEditing(loc);
    setForm({ name: loc.name, type: loc.type, address: loc.address || '', isActive: loc.isActive !== false });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      const url = editing ? `/api/locations/${editing.id}` : '/api/locations';
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (loc) => {
    if (!window.confirm(`Remove location ${loc.name}?`)) return;
    const res = await fetch(`/api/locations/${loc.id}`, { method: 'DELETE' });
    if (res.ok) loadData();
  };

  return (
    <AppShell
      title="Locations & Sites"
      subtitle="Manage offices, buildings, server rooms, and storage sites"
      onRefresh={loadData}
      actions={
        <button type="button" onClick={openCreate} className="pg-btn-primary text-xs sm:text-sm">
          <Plus className="w-4 h-4" />
          Add Location
        </button>
      }
    >
      <div className="space-y-5">
        <div className="pg-card p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              className="pg-input pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search locations by name or address..."
            />
          </div>
          <select className="pg-input sm:w-44" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All Types</option>
            {LOCATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="pg-card p-8 text-center text-gray-500">Loading locations...</div>
        ) : (
          <div className="max-h-[540px] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((loc) => (
                <div key={loc.id} className="pg-card pg-card-hover p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-mono-code text-orange-600">{loc.id}</span>
                        <h3 className="text-base font-bold text-gray-900 truncate">{loc.name}</h3>
                        <div className="text-xs text-gray-500">{loc.type}</div>
                      </div>
                    </div>
                    <StatusBadge value={loc.isActive ? 'Active' : 'Returned'} />
                  </div>

                  <div className="text-xs text-gray-600">{loc.address || 'No address provided'}</div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-gray-700">
                      <Laptop className="w-3.5 h-3.5 text-orange-500" />
                      {loc.assetCount || 0} asset{loc.assetCount === 1 ? '' : 's'}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(loc)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-orange-600 hover:bg-orange-50"
                        title="Edit location"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(loc)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Delete location"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="pg-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">{editing ? `Edit ${editing.name}` : 'Add Location'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Location Name *</label>
                <input
                  className="pg-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Mumbai Branch"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Type</label>
                <select
                  className="pg-input"
                  value={form.type}
                  onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                >
                  {LOCATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Address / Notes</label>
                <input
                  className="pg-input"
                  value={form.address}
                  onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Building, floor, city"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="pg-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="pg-btn-primary">
                  {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Location'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
