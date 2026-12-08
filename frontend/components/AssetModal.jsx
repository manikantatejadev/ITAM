import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = ['Laptop', 'Desktop', 'Monitor', 'Printer', 'Server', 'Network', 'Mobile', 'Peripheral'];
const STATUSES = ['Available', 'In Use', 'Under Maintenance', 'Retired'];
const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor'];
const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'Operations', 'Finance', 'HR', 'IT Support', 'Sales'];
const LOCATIONS = ['Hyderabad HQ', 'Bengaluru Office', 'Chennai Office', 'Pune Office', 'Remote'];
const VENDORS = ['Dell Technologies', 'Apple India', 'HP Enterprise', 'Lenovo', 'Cisco Systems', 'Logitech'];

export default function AssetModal({ open, initialAsset, employees = [], onClose, onSaved }) {
  const [form, setForm] = useState({
    name: '',
    category: 'Laptop',
    brand: '',
    model: '',
    serial: '',
    status: 'Available',
    condition: 'Good',
    purchaseDate: new Date().toISOString().slice(0, 10),
    cost: '',
    warrantyExpiry: new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10),
    assignedTo: '',
    location: 'Hyderabad HQ',
    vendor: 'Dell Technologies',
    department: 'IT Support',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialAsset) {
      setForm({
        name: initialAsset.name || '',
        category: initialAsset.category || 'Laptop',
        brand: initialAsset.brand || '',
        model: initialAsset.model || '',
        serial: initialAsset.serial || '',
        status: initialAsset.status || 'Available',
        condition: initialAsset.condition || 'Good',
        purchaseDate: initialAsset.purchaseDate || new Date().toISOString().slice(0, 10),
        cost: initialAsset.cost ?? '',
        warrantyExpiry: initialAsset.warrantyExpiry || '',
        assignedTo: initialAsset.assignedTo || '',
        location: initialAsset.location || 'Hyderabad HQ',
        vendor: initialAsset.vendor || 'Dell Technologies',
        department: initialAsset.department || 'IT Support',
      });
    } else {
      setForm({
        name: '',
        category: 'Laptop',
        brand: '',
        model: '',
        serial: '',
        status: 'Available',
        condition: 'Good',
        purchaseDate: new Date().toISOString().slice(0, 10),
        cost: '',
        warrantyExpiry: new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10),
        assignedTo: '',
        location: 'Hyderabad HQ',
        vendor: 'Dell Technologies',
        department: 'IT Support',
      });
    }
    setError('');
  }, [open, initialAsset]);

  if (!open) return null;

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Asset name is required.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        cost: Number(form.cost || 0),
        assignedTo: form.assignedTo || null,
      };
      const url = initialAsset ? `/api/assets/${initialAsset.id}` : '/api/assets';
      const method = initialAsset ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Failed to save asset.');
      onSaved(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="pg-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{initialAsset ? `Edit ${initialAsset.id}` : 'Register New Asset'}</h2>
            <p className="text-xs text-slate-500">Hardware details, assignment, and warranty coverage</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Asset Name *</label>
              <input className="pg-input" value={form.name} onChange={update('name')} placeholder="MacBook Pro 16-inch" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Serial Number</label>
              <input className="pg-input font-mono-code" value={form.serial} onChange={update('serial')} placeholder="MBP-16-088" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select className="pg-input" value={form.category} onChange={update('category')}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
              <select className="pg-input" value={form.status} onChange={update('status')}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Brand</label>
              <input className="pg-input" value={form.brand} onChange={update('brand')} placeholder="Apple / Dell / HP" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Model</label>
              <input className="pg-input" value={form.model} onChange={update('model')} placeholder="Latitude 7440" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Employee</label>
              <select className="pg-input" value={form.assignedTo} onChange={update('assignedTo')}>
                <option value="">Unassigned (In Stock)</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.department})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select className="pg-input" value={form.department} onChange={update('department')}>
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
              <select className="pg-input" value={form.location} onChange={update('location')}>
                {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Vendor</label>
              <select className="pg-input" value={form.vendor} onChange={update('vendor')}>
                {VENDORS.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Condition</label>
              <select className="pg-input" value={form.condition} onChange={update('condition')}>
                {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Purchase Cost (INR)</label>
              <input type="number" className="pg-input font-mono-code" value={form.cost} onChange={update('cost')} placeholder="85000" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Purchase Date</label>
              <input type="date" className="pg-input" value={form.purchaseDate} onChange={update('purchaseDate')} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Warranty Expiry</label>
              <input type="date" className="pg-input" value={form.warrantyExpiry} onChange={update('warrantyExpiry')} />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200">
            <button type="button" onClick={onClose} className="pg-btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="pg-btn-primary">
              {saving ? 'Saving...' : initialAsset ? 'Save Changes' : 'Add Asset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
