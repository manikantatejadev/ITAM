const STYLES = {
  'In Use': 'bg-blue-50 text-blue-700 border-blue-200',
  Available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Under Maintenance': 'bg-amber-50 text-amber-700 border-amber-200',
  Retired: 'bg-rose-50 text-rose-700 border-rose-200',

  Active: 'bg-blue-50 text-blue-700 border-blue-200',
  Overdue: 'bg-rose-50 text-rose-700 border-rose-200',
  Returned: 'bg-slate-100 text-slate-600 border-slate-200',

  Open: 'bg-amber-50 text-amber-700 border-amber-200',
  'In Progress': 'bg-sky-50 text-sky-700 border-sky-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  High: 'bg-rose-50 text-rose-700 border-rose-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-slate-100 text-slate-600 border-slate-200',

  'Expiring Soon': 'bg-amber-50 text-amber-700 border-amber-200',
  Preferred: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'On Leave': 'bg-amber-50 text-amber-700 border-amber-200',
};

export default function StatusBadge({ value }) {
  const cls = STYLES[value] || 'bg-slate-100 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-85" />
      {value || '—'}
    </span>
  );
}
