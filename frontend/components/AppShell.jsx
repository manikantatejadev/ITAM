import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  LayoutDashboard,
  Laptop,
  ArrowLeftRight,
  Users,
  Wrench,
  KeyRound,
  Building2,
  BarChart3,
  Settings,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
  RefreshCw,
  MapPin,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import ProgienceLogo from './ProgienceLogo';
import AssetChatbot from './AssetChatbot';
import { clearStoredAuth, getStoredAuth } from '../utils/auth';

const ADMIN_NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ href: '/', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Inventory & People',
    items: [
      { href: '/assets', label: 'Assets', icon: Laptop },
      { href: '/assignments', label: 'Assignments', icon: ArrowLeftRight },
      { href: '/employees', label: 'Employees', icon: Users },
    ],
  },
  {
    label: 'Operations',
    items: [
      { href: '/maintenance', label: 'Maintenance', icon: Wrench },
      { href: '/licenses', label: 'Licenses', icon: KeyRound },
      { href: '/vendors', label: 'Vendors', icon: Building2 },
      { href: '/locations', label: 'Locations', icon: MapPin },
    ],
  },
  {
    label: 'Insights & System',
    items: [
      { href: '/data-quality', label: 'Data Quality', icon: ShieldCheck },
      { href: '/import', label: 'Bulk Import', icon: Upload },
      { href: '/reports', label: 'Reports', icon: BarChart3 },
      { href: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

const USER_NAV_GROUPS = [
  {
    label: 'My Workspace',
    items: [
      { href: '/', label: 'My Dashboard', icon: LayoutDashboard },
      { href: '/my-assets', label: 'My IT Assets', icon: Laptop },
      { href: '/maintenance', label: 'Report Issue', icon: Wrench },
      { href: '/settings', label: 'Profile & Session', icon: Settings },
    ],
  },
];

export default function AppShell({ title, subtitle, actions, onRefresh, children }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const auth = getStoredAuth();
    setUser(auth.user);

    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((stats) => {
        if (!stats) return;
        const nextAlerts = [];
        if (stats.openTickets > 0) {
          nextAlerts.push({
            id: 'tickets',
            title: `${stats.openTickets} open maintenance ticket${stats.openTickets > 1 ? 's' : ''}`,
            href: '/maintenance',
          });
        }
        if (stats.expiringWarranties > 0) {
          nextAlerts.push({
            id: 'warranties',
            title: `${stats.expiringWarranties} asset warranty expiring within 90 days`,
            href: '/reports',
          });
        }
        setAlerts(nextAlerts);
      })
      .catch(() => {});
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/assets?q=${encodeURIComponent(q)}`);
  };

  const handleLogout = () => {
    clearStoredAuth();
    router.replace('/login');
  };

  const navGroups = user?.isAdmin === false ? USER_NAV_GROUPS : ADMIN_NAV_GROUPS;

  const isActive = (href) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex text-gray-900">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Clean Light Sidebar matching ResourceManagement (COE2.0) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-68 flex flex-col bg-white border-r border-gray-200 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b border-gray-100 flex items-center justify-between">
          <Link href="/" className="block">
            <ProgienceLogo size="sm" variant="light" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        active
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-md shadow-orange-200/60'
                          : 'text-slate-600 hover:bg-orange-50/70 hover:text-orange-700'
                      }`}
                    >
                      <Icon className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-white' : 'text-orange-500/80'}`} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Footer */}
        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm">
                {user?.initials || 'TG'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-gray-900 truncate">{user?.name || 'Admin User'}</div>
                <div className="text-[11px] text-gray-500 truncate">{user?.role || 'IT Administrator'}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="p-2 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-[72px] px-4 sm:px-7 border-b border-gray-200 bg-white/95 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">{title}</h1>
              {subtitle && <p className="text-xs text-gray-500 truncate">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <form onSubmit={handleSearchSubmit} className="hidden md:block relative w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assets, serials..."
                className="pg-input pl-9 py-1.5 text-xs bg-gray-50"
              />
            </form>

            {actions}

            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                title="Refresh data"
                className="p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-orange-600 hover:bg-orange-50/50 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-orange-600 hover:bg-orange-50/50 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {alerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-[10px] font-bold text-white flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 pg-card p-3 z-50">
                  <div className="text-xs font-semibold text-gray-900 mb-2 px-1">Notifications</div>
                  {alerts.length === 0 ? (
                    <div className="text-xs text-gray-500 px-1 py-2">All systems healthy.</div>
                  ) : (
                    <div className="space-y-1.5">
                      {alerts.map((a) => (
                        <Link
                          key={a.id}
                          href={a.href}
                          onClick={() => setNotifOpen(false)}
                          className="block px-2.5 py-2 rounded-lg bg-gray-50 hover:bg-orange-50 text-xs text-gray-700 hover:text-orange-700 transition-colors"
                        >
                          {a.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 w-full">{children}</main>
      </div>
      <AssetChatbot />
    </div>
  );
}
