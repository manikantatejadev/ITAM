import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Laptop,
  CheckCircle2,
  PackageCheck,
  Wrench,
  IndianRupee,
  KeyRound,
  Plus,
  ArrowLeftRight,
  Clock,
  Activity,
  BarChart3,
  QrCode,
  Upload,
  ShieldCheck,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import ScanAssetModal from '../components/ScanAssetModal';
import StatusBadge from '../components/StatusBadge';
import { daysUntil, formatDate, getStoredAuth, shortINR } from '../utils/auth';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [myAssets, setMyAssets] = useState([]);
  const [myAssignments, setMyAssignments] = useState([]);
  const [myTickets, setMyTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanOpen, setScanOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const authUser = getStoredAuth().user;
      setUser(authUser);

      if (authUser?.isAdmin === false) {
        const [astRes, asgRes, tktRes] = await Promise.all([
          fetch('/api/assets'),
          fetch('/api/assignments'),
          fetch('/api/maintenance'),
        ]);
        const [astJson, asgJson, tktJson] = await Promise.all([astRes.json(), asgRes.json(), tktRes.json()]);
        const empId = authUser.employeeId;
        const mine = (Array.isArray(astJson) ? astJson : []).filter((a) => a.assignedTo === empId);
        const myIds = new Set(mine.map((a) => a.id));
        setMyAssets(mine);
        setMyAssignments((Array.isArray(asgJson) ? asgJson : []).filter((x) => x.employeeId === empId && x.status !== 'Returned'));
        setMyTickets((Array.isArray(tktJson) ? tktJson : []).filter((t) => myIds.has(t.assetId) && t.status !== 'Resolved'));
      } else {
        const [statsRes, actRes] = await Promise.all([fetch('/api/stats'), fetch('/api/activity')]);
        const [statsJson, actJson] = await Promise.all([statsRes.json(), actRes.json()]);
        setStats(statsJson);
        setActivity(Array.isArray(actJson) ? actJson : []);
      }
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const kpis = stats
    ? [
      {
        label: 'Total Assets',
        value: stats.totalAssets,
        sub: `${stats.totals?.employees || 0} employees tracked`,
        icon: Laptop,
        href: '/assets',
        bg: 'bg-gradient-to-br from-orange-400 via-pink-400 to-red-400',
        border: 'border-transparent',
        shadow: 'shadow-lg shadow-pink-200/50',
        iconBg: 'bg-white/20',
        valueColor: 'text-white',
        labelColor: 'text-white/90',
        subColor: 'text-white/90',
      },
      {
        label: 'In Use',
        value: stats.inUse,
        sub: `${stats.activeAssignments} active assignments`,
        icon: PackageCheck,
        href: '/assignments',
        bg: 'bg-gradient-to-b from-white via-indigo-50 to-indigo-100/60',
        border: 'border-indigo-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-indigo-400 to-violet-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-indigo-600',
      },
      {
        label: 'Available Stock',
        value: stats.available,
        sub: 'Ready for deployment',
        icon: CheckCircle2,
        href: '/assets',
        bg: 'bg-gradient-to-b from-white via-emerald-50 to-emerald-100/60',
        border: 'border-emerald-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-emerald-400 to-teal-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-emerald-600',
      },
      {
        label: 'Maintenance',
        value: stats.underMaintenance,
        sub: `${stats.openTickets} open tickets`,
        icon: Wrench,
        href: '/maintenance',
        bg: 'bg-gradient-to-b from-white via-amber-50 to-amber-100/60',
        border: 'border-amber-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-yellow-400 to-amber-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-amber-600',
      },
      {
        label: 'Portfolio Value',
        value: shortINR(stats.totalValue),
        sub: `${stats.expiringWarranties} warranties in 90d`,
        icon: IndianRupee,
        href: '/reports',
        bg: 'bg-gradient-to-b from-white via-sky-50 to-sky-100/60',
        border: 'border-sky-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-sky-400 to-blue-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-sky-600',
      },
      {
        label: 'License Seats',
        value: `${stats.licenseUsed}/${stats.licenseSeats}`,
        sub: `${stats.licenseSeats ? Math.round((stats.licenseUsed / stats.licenseSeats) * 100) : 0}% utilization`,
        icon: KeyRound,
        href: '/licenses',
        bg: 'bg-gradient-to-b from-white via-rose-50 to-rose-100/60',
        border: 'border-rose-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-red-400 to-pink-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-rose-600',
      },
    ]
    : [];

  const maxCategory = Math.max(1, ...(stats?.byCategory || []).map((c) => c.value));
  const maxTrend = Math.max(1, ...(stats?.monthlyAssignments || []).map((m) => m.value));

  if (user?.isAdmin === false) {
    const pendingAck = myAssignments.filter((a) => !a.acknowledged).length;
    const expiringCount = myAssets.filter((a) => {
      const d = daysUntil(a.warrantyExpiry);
      return d >= 0 && d <= 90;
    }).length;

    const handleAck = async (asgId) => {
      const res = await fetch(`/api/assignments/${asgId}/acknowledge`, { method: 'PUT' });
      if (res.ok) loadData();
    };

    const userKpis = [
      {
        label: 'My Assigned Assets',
        value: myAssets.length,
        sub: `${user.department || 'Team'} · ${user.location || 'Office'}`,
        icon: Laptop,
        bg: 'bg-gradient-to-br from-orange-400 via-pink-400 to-red-400',
        border: 'border-transparent',
        shadow: 'shadow-lg shadow-pink-200/50',
        iconBg: 'bg-white/20',
        valueColor: 'text-white',
        labelColor: 'text-white/90',
        subColor: 'text-white/90',
      },
      {
        label: 'Pending Ack',
        value: pendingAck,
        sub: pendingAck ? 'Confirm receipt below' : 'All devices acknowledged',
        icon: CheckCircle2,
        bg: 'bg-gradient-to-b from-white via-emerald-50 to-emerald-100/60',
        border: 'border-emerald-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-emerald-400 to-teal-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-emerald-600',
      },
      {
        label: 'Open My Tickets',
        value: myTickets.length,
        sub: 'Active repair requests',
        icon: Wrench,
        bg: 'bg-gradient-to-b from-white via-amber-50 to-amber-100/60',
        border: 'border-amber-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-yellow-400 to-amber-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-amber-600',
      },
      {
        label: 'Warranties < 90d',
        value: expiringCount,
        sub: 'Devices nearing expiry',
        icon: Clock,
        bg: 'bg-gradient-to-b from-white via-sky-50 to-sky-100/60',
        border: 'border-sky-100',
        shadow: 'shadow-md',
        iconBg: 'bg-gradient-to-r from-sky-400 to-blue-500 shadow-sm',
        valueColor: 'text-gray-900',
        labelColor: 'text-gray-500',
        subColor: 'text-sky-600',
      },
    ];

    return (
      <AppShell
        title="My IT Assets"
        subtitle={`Welcome back, ${user.name} · View, scan, and acknowledge your assigned devices`}
        onRefresh={loadData}
        actions={
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setScanOpen(true)} className="pg-btn-ghost text-xs sm:text-sm">
              <QrCode className="w-4 h-4 text-orange-600" />
              Scan Asset
            </button>
            <Link href="/maintenance" className="pg-btn-primary text-xs sm:text-sm">
              <Wrench className="w-4 h-4" />
              Report Issue
            </Link>
          </div>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {userKpis.map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className={`${k.bg} border ${k.border} ${k.shadow} rounded-2xl p-4 flex flex-col justify-between gap-3`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${k.labelColor}`}>{k.label}</span>
                    <div className={`w-9 h-9 rounded-xl ${k.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className={`text-2xl font-extrabold ${k.valueColor} font-display`}>{k.value}</div>
                    <div className={`text-[11px] font-medium mt-1 ${k.subColor}`}>{k.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pg-card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-gray-900">Assigned to You</h2>
                <p className="text-xs text-gray-500">Acknowledge receipt or open device details</p>
              </div>
              <Link href="/my-assets" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                View all →
              </Link>
            </div>
            <div className="overflow-auto max-h-[420px]">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 z-10 bg-gray-50 shadow-[0_1px_0_0_#e5e7eb]">
                  <tr className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                    <th className="py-3 px-4">Device</th>
                    <th className="py-3 px-4">Serial</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Acknowledgment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {myAssets.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">No devices currently assigned.</td>
                    </tr>
                  ) : (
                    myAssets.map((a) => {
                      const asg = myAssignments.find((x) => x.assetId === a.id);
                      return (
                        <tr key={a.id} className="hover:bg-orange-50/30">
                          <td className="py-3 px-4">
                            <Link href={`/assets/${a.id}`} className="font-semibold text-gray-900 hover:text-orange-600">
                              {a.name}
                            </Link>
                            <div className="text-xs font-mono-code text-orange-600">{a.id}</div>
                          </td>
                          <td className="py-3 px-4 font-mono-code text-xs text-gray-600">{a.serial}</td>
                          <td className="py-3 px-4 text-xs text-gray-600">{a.location}</td>
                          <td className="py-3 px-4"><StatusBadge value={a.status} /></td>
                          <td className="py-3 px-4 text-right">
                            {asg?.acknowledged ? (
                              <span className="text-xs font-semibold text-emerald-600">Acknowledged</span>
                            ) : asg ? (
                              <button type="button" onClick={() => handleAck(asg.id)} className="pg-btn-primary text-xs py-1 px-3">
                                Acknowledge
                              </button>
                            ) : (
                              <span className="text-xs text-gray-400">Assigned</span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <ScanAssetModal open={scanOpen} onClose={() => setScanOpen(false)} onVerified={loadData} />
      </AppShell>
    );
  }

  return (
    <AppShell
      title="ITAM"
      subtitle="Asset Directory & Resource Management"
      onRefresh={loadData}
      actions={
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setScanOpen(true)} className="pg-btn-ghost text-xs sm:text-sm">
            <QrCode className="w-4 h-4 text-orange-600" />
            <span className="hidden sm:inline">Scan Asset</span>
          </button>
          <Link href="/assets" className="pg-btn-primary text-xs sm:text-sm">
            <Plus className="w-4 h-4" />
            Manage Assets
          </Link>
        </div>
      }
    >
      {loading && !stats ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="pg-card h-28 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quick Actions Bar matching ResourceManagement ITAS */}
          <div className="flex flex-wrap gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <Link
              href="/assets"
              className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-semibold rounded-xl shadow-md shadow-orange-200/50 flex items-center gap-2 text-sm transition-all"
            >
              <Plus className="w-4 h-4" /> Register / Onboard Asset
            </Link>
            <Link
              href="/assignments"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" /> Assign / Return Device
            </Link>
            <Link
              href="/maintenance"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <Wrench className="w-4 h-4" /> Raise Maintenance Ticket
            </Link>
            <Link
              href="/licenses"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <KeyRound className="w-4 h-4" /> Audit Licenses
            </Link>
            <Link
              href="/reports"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <BarChart3 className="w-4 h-4" /> Reports &amp; Warranty
            </Link>
            <Link
              href="/import"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <Upload className="w-4 h-4" /> Bulk CSV Import
            </Link>
            <Link
              href="/data-quality"
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm transition-colors"
            >
              <ShieldCheck className="w-4 h-4" /> Data Quality &amp; Verify
            </Link>
          </div>

          {/* 6-Card KPI Grid matching ResourceManagement ITAS OverviewTab */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpis.map((k) => {
              const Icon = k.icon;
              return (
                <Link
                  key={k.label}
                  href={k.href}
                  className={`${k.bg} border ${k.border} ${k.shadow} rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${k.labelColor}`}>{k.label}</span>
                    <div className={`w-9 h-9 rounded-xl ${k.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className={`text-2xl font-extrabold ${k.valueColor} font-display`}>{k.value}</div>
                    <div className={`text-[11px] font-medium mt-1 ${k.subColor}`}>{k.sub}</div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="pg-card p-5 lg:col-span-5">
              <h2 className="text-base font-bold text-gray-900 mb-1">Assets by Category</h2>
              <p className="text-xs text-gray-500 mb-4">Hardware distribution across types</p>
              <div className="space-y-3">
                {(stats?.byCategory || []).map((cat) => (
                  <div key={cat.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-700 font-medium">{cat.label}</span>
                      <span className="text-gray-500 font-mono-code">{cat.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"
                        style={{ width: `${Math.round((cat.value / maxCategory) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pg-card p-5 lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <h2 className="text-base font-bold text-gray-900 mb-1">Fleet Status Breakdown</h2>
                <p className="text-xs text-gray-500 mb-4">Current operational state of all registered hardware</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(stats?.byStatus || []).map((st) => (
                    <div key={st.label} className="p-3 rounded-xl bg-gray-50 border border-gray-200/80">
                      <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: st.color }} />
                        {st.label}
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mt-1.5 font-display">{st.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    6-Month Assignment Velocity
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-2.5 items-end h-28 pt-2">
                  {(stats?.monthlyAssignments || []).map((m) => (
                    <div key={m.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] font-mono-code text-gray-600">{m.value}</span>
                      <div className="w-full max-w-[34px] rounded-t-lg bg-gray-100 flex items-end h-16 overflow-hidden">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-orange-500 to-yellow-400"
                          style={{ height: `${Math.max(14, Math.round((m.value / maxTrend) * 100))}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-gray-500">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Expiring Warranties & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="pg-card p-5 lg:col-span-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    Upcoming Warranty Expirations
                  </h2>
                  <p className="text-xs text-gray-500">Next 5 assets approaching end of coverage</p>
                </div>
                <Link href="/reports" className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                  Full report
                </Link>
              </div>

              <div className="divide-y divide-gray-100">
                {(stats?.expiringSoon || []).map((item) => (
                  <Link
                    key={item.id}
                    href={`/assets/${item.id}`}
                    className="py-3 flex items-center justify-between gap-3 hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-gray-900 truncate">{item.name}</div>
                      <div className="text-xs text-gray-500">
                        <span className="font-mono-code text-orange-600">{item.id}</span> · {item.assignedTo}
                      </div>
                    </div>
                    <span className="text-xs font-mono-code text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 shrink-0">
                      {formatDate(item.date)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pg-card p-5 lg:col-span-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-500" />
                    Recent Activity
                  </h2>
                  <p className="text-xs text-gray-500">Live audit log across all modules</p>
                </div>
              </div>

              <div className="space-y-3">
                {activity.slice(0, 6).map((act) => (
                  <div key={act.id} className="flex items-start justify-between gap-3 text-xs">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span className="text-gray-700 leading-relaxed">{act.message}</span>
                    </div>
                    <span className="text-gray-400 shrink-0">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      <ScanAssetModal open={scanOpen} onClose={() => setScanOpen(false)} onVerified={loadData} />
    </AppShell>
  );
}
