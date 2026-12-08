import { useState } from 'react';
import Link from 'next/link';
import { QrCode, Search, X, ShieldCheck, ArrowUpRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ScanAssetModal({ open, onClose, onVerified }) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);

  if (!open) return null;

  const handleLookup = async (e) => {
    e.preventDefault();
    const q = code.trim();
    if (!q) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`/api/assets?q=${encodeURIComponent(q)}`);
      const list = await res.json();
      const exact =
        list.find((a) => a.id.toLowerCase() === q.toLowerCase() || a.serial.toLowerCase() === q.toLowerCase()) ||
        list[0];
      if (!exact) {
        setError(`No asset matched "${q}". Try an Asset ID like AST-1001 or Serial Number.`);
      } else {
        setResult(exact);
      }
    } catch {
      setError('Failed to look up asset.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!result) return;
    setVerifying(true);
    try {
      const res = await fetch(`/api/assets/${result.id}/verify`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        setResult(updated);
        onVerified?.(updated);
      }
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="pg-card w-full max-w-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Scan / Lookup Asset</h2>
              <p className="text-xs text-gray-500">Enter an Asset Tag (AST-1001) or Serial Number</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleLookup} className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              className="pg-input pl-10 font-mono-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="AST-1001 or DNL-5420-001"
              autoFocus
            />
          </div>
          <button type="submit" disabled={loading} className="pg-btn-primary">
            {loading ? 'Searching...' : 'Lookup'}
          </button>
        </form>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 mb-3">
            {error}
          </div>
        )}

        {result && (
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-mono-code text-orange-600 font-semibold">{result.id}</span>
                <h3 className="text-base font-bold text-gray-900">{result.name}</h3>
                <p className="text-xs text-gray-500">
                  {result.category} · Serial: <span className="font-mono-code">{result.serial}</span>
                </p>
              </div>
              <StatusBadge value={result.status} />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-gray-200">
                <span className="text-gray-400 block">Assigned To</span>
                <span className="font-semibold text-gray-900">{result.assignedName || 'Unassigned'}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-gray-200">
                <span className="text-gray-400 block">Location</span>
                <span className="font-semibold text-gray-900">{result.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <button
                type="button"
                onClick={handleVerify}
                disabled={verifying || result.verified}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                  result.verified
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                {result.verified ? 'Verified' : verifying ? 'Verifying...' : 'Mark Verified'}
              </button>

              <Link
                href={`/assets/${result.id}`}
                onClick={onClose}
                className="text-xs font-semibold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
              >
                Open Full Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
