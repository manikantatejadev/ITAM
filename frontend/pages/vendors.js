import { useCallback, useEffect, useMemo, useState } from 'react';
import { Mail, Phone, Star, Laptop, Search, Building2, Award } from 'lucide-react';
import AppShell from '../components/AppShell';
import StatusBadge from '../components/StatusBadge';

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/vendors');
      const data = await res.json();
      setVendors(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const insights = useMemo(() => {
    const preferred = vendors.filter((v) => v.status === 'Preferred').length;
    const totalAssets = vendors.reduce((s, v) => s + Number(v.assets || 0), 0);
    const avgRating = vendors.length
      ? (vendors.reduce((s, v) => s + Number(v.rating || 0), 0) / vendors.length).toFixed(1)
      : '0.0';
    return { total: vendors.length, preferred, totalAssets, avgRating };
  }, [vendors]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vendors.filter((v) => {
      if (catFilter !== 'all' && v.category !== catFilter) return false;
      if (!q) return true;
      return [v.id, v.name, v.category, v.contact, v.email].join(' ').toLowerCase().includes(q);
    });
  }, [vendors, query, catFilter]);

  return (
    <AppShell
      title="Vendors & Suppliers"
      subtitle="Approved hardware, networking, and peripheral partners"
      onRefresh={loadData}
    >
      <div className="space-y-5">
        <div className="pg-card p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              className="pg-input pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vendors by name, contact, or email..."
            />
          </div>
          <select className="pg-input sm:w-48" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="Hardware">Hardware</option>
            <option value="Networking">Networking</option>
            <option value="Peripherals">Peripherals</option>
          </select>
        </div>

        {loading ? (
          <div className="pg-card p-8 text-center text-slate-500">Loading vendors...</div>
        ) : (
          <div className="max-h-[540px] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((v) => (
                <div key={v.id} className="pg-card pg-card-hover p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono-code text-orange-600">{v.id}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{v.name}</h3>
                      <div className="text-xs text-slate-500">{v.category} · Contact: {v.contact}</div>
                    </div>
                    <StatusBadge value={v.status} />
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{v.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{v.phone}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {v.rating}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                      <Laptop className="w-3.5 h-3.5 text-orange-500" />
                      {v.assets} supplied assets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
