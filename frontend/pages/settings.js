import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { RotateCcw, LogOut, ShieldCheck } from 'lucide-react';
import AppShell from '../components/AppShell';
import { clearStoredAuth, getStoredAuth } from '../utils/auth';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setUser(getStoredAuth().user);
  }, []);

  const handleResetDemo = async () => {
    if (!window.confirm('Restore all assets, assignments, tickets, and licenses to the original demo seed?')) return;
    setResetting(true);
    setMessage('');
    try {
      const res = await fetch('/api/reset', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setMessage(data.message || 'Demo data restored.');
      }
    } finally {
      setResetting(false);
    }
  };

  const handleLogout = () => {
    clearStoredAuth();
    router.replace('/login');
  };

  return (
    <AppShell title="Settings" subtitle="Workspace configuration, session details, and demo reset">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
        <div className="pg-card p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold text-white">
              {user?.initials || 'TG'}
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">{user?.name || 'Teja Geddada'}</h2>
              <p className="text-xs text-slate-500">{user?.email || 'admin@progience.com'} · {user?.role || 'IT Administrator'}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Active authenticated session
            </div>
            <button type="button" onClick={handleLogout} className="pg-btn-ghost text-xs text-rose-600 hover:text-rose-700">
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        </div>

        <div className="pg-card p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Demo Environment</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            The backend runs with an in-memory dataset for Progience ITAM. You can restore all seed assets, employees, assignments, maintenance tickets, and licenses at any time.
          </p>

          {message && (
            <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700">
              {message}
            </div>
          )}

          <div className="pt-1">
            <button type="button" onClick={handleResetDemo} disabled={resetting} className="pg-btn-primary text-xs">
              <RotateCcw className="w-4 h-4" />
              {resetting ? 'Restoring...' : 'Reset Demo Data'}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
