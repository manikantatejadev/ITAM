/* ============================================================
   Progience ITAM — application shell + all submodules
   Dummy-data API served by ../backend/server.js
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- auth guard ---------------- */
  const token = localStorage.getItem('itam_token');
  let storedUser = null;
  try { storedUser = JSON.parse(localStorage.getItem('itam_user') || 'null'); } catch (e) { storedUser = null; }
  if (!token || !storedUser) { location.replace('/login.html'); return; }

  /* ---------------- icons ---------------- */
  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.6"/><rect x="14" y="3" width="7" height="5" rx="1.6"/><rect x="14" y="12" width="7" height="9" rx="1.6"/><rect x="3" y="16" width="7" height="5" rx="1.6"/>',
    box: '<path d="M21 8.5v7a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 15.5v-7a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8.5Z"/><path d="M3.3 7.3 12 12l8.7-4.7"/><path d="M12 22V12"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3"/><path d="m16 4 4 4"/><path d="m13 7 3 3"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/><path d="M10 21v-3h4v3"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.6.62 1.06 1.22 1.2H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M8.5 16.1a6 6 0 0 1 7 0"/><path d="M2 8.8a16 16 0 0 1 20 0"/><circle cx="12" cy="20" r="1"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>',
    mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    tag: '<path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3Z"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/>'
  };

  const svg = (name, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------------- dom + state ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const viewEl = $('#view');
  const navRoot = $('#navRoot');
  const userCard = $('#userCard');
  const pageTitle = $('#pageTitle');
  const modalRoot = $('#modalRoot');
  const toastRoot = $('#toastRoot');
  const notifBtn = $('#notifBtn');
  const notifPanel = $('#notifPanel');
  const notifCount = $('#notifCount');

  const CATEGORIES = ['Laptop', 'Desktop', 'Monitor', 'Printer', 'Server', 'Network', 'Mobile', 'Peripheral'];
  const STATUSES = ['In Use', 'Available', 'Under Maintenance', 'Retired'];
  const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor'];
  const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'Operations', 'Finance', 'HR', 'IT Support', 'Sales'];
  const LOCATIONS = ['Hyderabad HQ', 'Bengaluru Office', 'Chennai Office', 'Pune Office', 'Remote'];
  const VENDOR_NAMES = ['Dell Technologies', 'Apple India', 'HP Enterprise', 'Lenovo', 'Cisco Systems', 'Logitech'];
  const TECHNICIANS = ['Rahul Verma', 'Bob Wilson', 'Arjun Patel'];

  const state = {
    user: storedUser,
    assets: [],
    employees: [],
    assignments: [],
    maintenance: [],
    licenses: [],
    vendors: [],
    stats: null,
    activity: [],
    filters: { q: '', category: 'all', status: 'all' },
    empQuery: '',
    ticketFilter: 'all',
    prefs: (() => { try { return JSON.parse(localStorage.getItem('itam_prefs') || '{}'); } catch (e) { return {}; } })(),
  };

  /* ---------------- formatting helpers ---------------- */
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  const shortMoney = (n) => {
    n = Number(n || 0);
    if (n >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr';
    if (n >= 1e5) return '₹' + (n / 1e5).toFixed(1) + ' L';
    if (n >= 1e3) return '₹' + Math.round(n / 1e3) + 'K';
    return '₹' + n;
  };
  const fmtDate = (s) => {
    if (!s) return '—';
    const d = new Date(s);
    if (isNaN(d)) return esc(s);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };
  const yearOf = (s) => { const d = new Date(s); return isNaN(d) ? '—' : d.getFullYear(); };
  const daysUntil = (s) => { const d = new Date(s); return isNaN(d) ? Infinity : Math.ceil((d - new Date()) / 86400000); };
  const initials = (name) => String(name || '?').trim().split(/\s+/).map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const options = (list, selected) => list.map((o) => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    return `<option value="${esc(v)}"${String(v) === String(selected) ? ' selected' : ''}>${esc(l)}</option>`;
  }).join('');
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const plusYearsISO = (n) => { const d = new Date(); d.setFullYear(d.getFullYear() + n); return d.toISOString().slice(0, 10); };

  const STATUS_BADGE = {
    'In Use': 'blue', 'Available': 'green', 'Under Maintenance': 'amber', 'Retired': 'gray',
    'Active': 'green', 'Returned': 'gray', 'Overdue': 'red',
    'Open': 'amber', 'In Progress': 'blue', 'Resolved': 'green',
    'Expiring Soon': 'amber', 'Preferred': 'violet', 'On Leave': 'amber',
    'High': 'red', 'Medium': 'amber', 'Low': 'gray',
    'Excellent': 'green', 'Good': 'blue', 'Fair': 'amber', 'Poor': 'red'
  };
  const badge = (status) => `<span class="badge ${STATUS_BADGE[status] || 'gray'}"><span class="bdot"></span>${esc(status)}</span>`;

  const CAT_ICON = { Laptop: 'laptop', Desktop: 'monitor', Monitor: 'monitor', Printer: 'printer', Server: 'server', Network: 'wifi', Mobile: 'smartphone', Peripheral: 'mouse' };
  const catIcon = (cat) => CAT_ICON[cat] || 'box';

  /* ---------------- api ---------------- */
  async function api(path, opts) {
    const res = await fetch(path, Object.assign({ headers: { 'Content-Type': 'application/json' } }, opts));
    let data = {};
    try { data = await res.json(); } catch (e) { data = {}; }
    if (res.status === 401) { logout(); throw new Error('Session expired. Please sign in again.'); }
    if (!res.ok) throw new Error(data.message || 'Request failed (' + res.status + ')');
    return data;
  }

  async function loadAll() {
    const [assets, employees, assignments, maintenance, licenses, vendors, stats, activity] = await Promise.all([
      api('/api/assets'), api('/api/employees'), api('/api/assignments'), api('/api/maintenance'),
      api('/api/licenses'), api('/api/vendors'), api('/api/stats'), api('/api/activity')
    ]);
    Object.assign(state, { assets, employees, assignments, maintenance, licenses, vendors, stats, activity });
    renderNav();
    renderNotifications();
  }

  function logout() {
    localStorage.removeItem('itam_token');
    localStorage.removeItem('itam_user');
    location.replace('/login.html');
  }

  /* ---------------- toast ---------------- */
  function toast(message, type) {
    type = type || 'info';
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    const ico = type === 'success' ? '✓' : type === 'error' ? '!' : 'i';
    el.innerHTML = `<span class="t-icon">${ico}</span><span>${esc(message)}</span>`;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .25s, transform .25s';
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  /* ---------------- modal ---------------- */
  function openModal(html) {
    modalRoot.innerHTML = html;
    modalRoot.classList.add('open');
    document.body.style.overflow = 'hidden';
    const first = modalRoot.querySelector('input:not([type=hidden]), select, textarea');
    if (first) setTimeout(() => first.focus(), 70);
  }
  function closeModal() {
    modalRoot.classList.remove('open');
    modalRoot.innerHTML = '';
    document.body.style.overflow = '';
  }
  modalRoot.addEventListener('click', (e) => { if (e.target === modalRoot) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  function modalShell(opts) {
    return `<div class="modal${opts.wide ? ' wide' : ''}" role="dialog" aria-modal="true">
      <div class="modal-head">
        <div><h3>${esc(opts.title)}</h3>${opts.sub ? `<p>${esc(opts.sub)}</p>` : ''}</div>
        <button class="modal-close" data-action="close-modal" aria-label="Close">${svg('x')}</button>
      </div>
      <div class="modal-body">${opts.body}</div>
      <div class="modal-foot">${opts.foot || ''}</div>
    </div>`;
  }

  function confirmDialog(opts) {
    openModal(modalShell({
      title: opts.title,
      sub: opts.sub || '',
      body: `<p style="font-size:13.5px;color:var(--text-2);line-height:1.6">${esc(opts.message)}</p>`,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-danger" id="confirmYes">${esc(opts.confirmLabel || 'Confirm')}</button>`
    }));
    $('#confirmYes').addEventListener('click', () => { closeModal(); opts.onConfirm(); });
  }

  /* ---------------- csv ---------------- */
  function downloadCSV(filename, rows) {
    const csv = rows.map((r) => r.map((c) => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Exported ' + filename, 'success');
  }

  /* ---------------- shell: nav ---------------- */
  const NAV = [
    { label: 'Overview', items: [{ route: 'dashboard', label: 'Dashboard', icon: 'dashboard' }] },
    { label: 'Inventory', items: [
      { route: 'assets', label: 'Assets', icon: 'box', count: () => state.assets.length },
      { route: 'assignments', label: 'Assignments', icon: 'layers', count: () => state.assignments.filter((a) => a.status !== 'Returned').length }
    ] },
    { label: 'Operations', items: [
      { route: 'employees', label: 'Employees', icon: 'users', count: () => state.employees.length },
      { route: 'maintenance', label: 'Maintenance', icon: 'tool', count: () => state.maintenance.filter((m) => m.status !== 'Resolved').length },
      { route: 'licenses', label: 'Licenses', icon: 'key' },
      { route: 'vendors', label: 'Vendors', icon: 'building' }
    ] },
    { label: 'Insights', items: [{ route: 'reports', label: 'Reports', icon: 'chart' }] },
    { label: 'System', items: [{ route: 'settings', label: 'Settings', icon: 'settings' }] }
  ];

  function renderNav() {
    const r = currentRoute();
    const active = r.name === 'asset-detail' ? 'assets' : r.name;
    navRoot.innerHTML = NAV.map((sec) => `
      <div class="nav-section">
        <div class="nav-label">${sec.label}</div>
        ${sec.items.map((it) => {
          let count = '';
          if (it.count) {
            const v = it.count();
            if (v) count = `<span class="nav-count">${v}</span>`;
          }
          return `<a class="nav-item${active === it.route ? ' active' : ''}" href="#/${it.route}">${svg(it.icon)}<span>${it.label}</span>${count}</a>`;
        }).join('')}
      </div>`).join('');
  }

  function renderUserCard() {
    const u = state.user;
    userCard.innerHTML = `
      <div class="avatar">${esc(u.initials || initials(u.name))}</div>
      <div class="meta">
        <b>${esc(u.name)}</b>
        <span>${esc(u.role || 'IT Administrator')}</span>
      </div>
      <button class="logout" data-action="logout" title="Sign out" aria-label="Sign out">${svg('logout')}</button>`;
  }

  /* ---------------- notifications ---------------- */
  function renderNotifications() {
    if (!notifPanel) return;
    const openTickets = state.maintenance.filter((m) => m.status !== 'Resolved');
    const expiring = state.assets
      .filter((a) => { const d = daysUntil(a.warrantyExpiry); return d >= 0 && d <= 120; })
      .sort((a, b) => new Date(a.warrantyExpiry) - new Date(b.warrantyExpiry))
      .slice(0, 4);

    const items = [];
    openTickets.slice(0, 4).forEach((m) => {
      items.push(`<div class="dd-item"><span class="dot" style="background:#fbbf24"></span>
        <div><b>${esc(m.assetName || m.assetId)}</b><span>${esc(m.id)} · ${esc(m.priority)} priority · ${esc(m.status)}</span></div></div>`);
    });
    expiring.forEach((a) => {
      const d = daysUntil(a.warrantyExpiry);
      items.push(`<div class="dd-item"><span class="dot" style="background:#f87171"></span>
        <div><b>Warranty expiring · ${esc(a.name)}</b><span>${d <= 0 ? 'Expired' : d + ' days left'} · ${fmtDate(a.warrantyExpiry)}</span></div></div>`);
    });

    const count = openTickets.length + expiring.length;
    notifCount.textContent = count;
    notifCount.style.display = count ? 'grid' : 'none';
    notifPanel.innerHTML = `<div class="dd-head"><span>Notifications</span><span>${count}</span></div>` +
      (items.length ? items.join('') : '<div class="dd-empty">You are all caught up.</div>');
  }

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifPanel.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#notifWrap')) notifPanel.classList.remove('open');
  });

  /* ---------------- routing ---------------- */
  const TITLES = {
    dashboard: { title: 'Dashboard', sub: 'Overview' },
    assets: { title: 'Assets', sub: 'Inventory' },
    'asset-detail': { title: 'Asset details', sub: 'Inventory' },
    assignments: { title: 'Assignments', sub: 'Inventory' },
    employees: { title: 'Employees', sub: 'Operations' },
    maintenance: { title: 'Maintenance', sub: 'Operations' },
    licenses: { title: 'Licenses', sub: 'Operations' },
    vendors: { title: 'Vendors', sub: 'Operations' },
    reports: { title: 'Reports', sub: 'Insights' },
    settings: { title: 'Settings', sub: 'System' }
  };

  function currentRoute() {
    const raw = (location.hash || '#/dashboard').replace(/^#\/?/, '') || 'dashboard';
    const parts = raw.split('?');
    const segs = parts[0].split('/').filter(Boolean);
    const name = segs[0] === 'assets' && segs[1] ? 'asset-detail' : (segs[0] || 'dashboard');
    return { name, param: segs[1], query: new URLSearchParams(parts[1] || '') };
  }

  function render() {
    const r = currentRoute();
    const meta = TITLES[r.name] || TITLES.dashboard;
    pageTitle.innerHTML = `${esc(meta.title)}<small>${esc(meta.sub)}</small>`;
    document.title = meta.title + ' · Progience ITAM';
    renderNav();

    const fn = VIEWS[r.name] || VIEWS.dashboard;
    viewEl.innerHTML = fn(r);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function navigate(route) {
    closeModal();
    if (('#' + route) === location.hash) render();
    else location.hash = route;
  }

  window.addEventListener('hashchange', render);

  /* ---------------- placeholders (filled in later sections) ---------------- */
  const VIEWS = {};
  let openAssetModal = null;
  let openAssignmentModal = null;
  let openEmployeeModal = null;
  let openTicketModal = null;
  let openLicenseModal = null;
  let returnAssignment = null;
  let deleteAsset = null;

  /* ============================================================
     Charts + small presentational helpers
     ============================================================ */
  function kpiCard(o) {
    return `<div class="kpi">
      <div class="kpi-top">
        <div class="kpi-icon">${svg(o.icon)}</div>
        ${o.trend ? `<span class="kpi-trend${o.trendWarn ? ' warn' : ''}">${esc(o.trend)}</span>` : ''}
      </div>
      <div class="kpi-value">${o.value}</div>
      <div class="kpi-label">${esc(o.label)}</div>
      <div class="kpi-glow"></div>
    </div>`;
  }

  function donutChart(segments, centerValue, centerLabel) {
    const sum = segments.reduce((s, x) => s + x.value, 0) || 1;
    let acc = 0;
    const stops = segments.map((s) => {
      const from = (acc / sum) * 360;
      acc += s.value;
      const to = (acc / sum) * 360;
      return `${s.color} ${from.toFixed(2)}deg ${to.toFixed(2)}deg`;
    }).join(', ');
    return `<div class="donut" style="background: conic-gradient(${stops})">
      <div class="donut-center"><div><b>${centerValue}</b><span>${esc(centerLabel)}</span></div></div>
    </div>`;
  }

  function legendHTML(segments) {
    const total = segments.reduce((s, x) => s + x.value, 0) || 1;
    return `<div class="legend">${segments.map((s) => `
      <div class="legend-item">
        <span class="sw" style="background:${s.color}"></span>
        <span>${esc(s.label)}</span>
        <span class="val">${s.value}</span>
        <span class="pct">${Math.round((s.value / total) * 100)}%</span>
      </div>`).join('')}</div>`;
  }

  function barsHTML(items) {
    const max = Math.max.apply(null, items.map((i) => i.value).concat([1]));
    return items.map((i) => `<div class="bar-row">
      <span class="lbl" title="${esc(i.label)}">${esc(i.label)}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, (i.value / max) * 100).toFixed(1)}%"></div></div>
      <span class="val">${i.value}</span>
    </div>`).join('');
  }

  function areaChart(data) {
    const w = 600, h = 150, padX = 10, padY = 18;
    const max = Math.max.apply(null, data.map((d) => d.value).concat([1]));
    const x = (i) => padX + (i / Math.max(data.length - 1, 1)) * (w - padX * 2);
    const y = (v) => h - padY - (v / max) * (h - padY * 2);
    const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`);
    const line = 'M' + pts.join(' L');
    const area = `${line} L${x(data.length - 1).toFixed(1)},${h - padY} L${padX},${h - padY} Z`;
    const gid = 'ag' + Math.random().toString(36).slice(2, 7);
    const grid = [0.25, 0.5, 0.75].map((f) => `<line x1="0" y1="${y(max * f).toFixed(1)}" x2="${w}" y2="${y(max * f).toFixed(1)}" stroke="rgba(148,178,255,.09)" stroke-width="1"/>`).join('');
    const dots = data.map((d, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="3.4" fill="#0a1a35" stroke="#60a5fa" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join('');
    return `<svg class="sparkline" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Assignment trend">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity=".42"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
      </linearGradient></defs>
      ${grid}
      <path d="${area}" fill="url(#${gid})"/>
      <path d="${line}" fill="none" stroke="#60a5fa" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      ${dots}
    </svg>`;
  }

  function emptyState(icon, title, text, actionHTML) {
    return `<div class="empty">
      <div class="e-icon">${svg(icon)}</div>
      <h4>${esc(title)}</h4>
      <p>${esc(text)}</p>
      ${actionHTML || ''}
    </div>`;
  }

  /* ============================================================
     Dashboard
     ============================================================ */
  function greeting() {
    const hr = new Date().getHours();
    return hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  }

  VIEWS.dashboard = function () {
    const s = state.stats;
    if (!s) return `<div class="skeleton" style="height:240px"></div>`;
    const first = String(state.user.name || '').split(' ')[0];
    const byCat = s.byCategory.filter((c) => c.value > 0).sort((a, b) => b.value - a.value).slice(0, 6);
    const byDept = s.byDepartment.slice().sort((a, b) => b.value - a.value).slice(0, 6);
    const trend = s.monthlyAssignments || [];
    const recent = state.assets.slice(0, 5);

    const feedIcons = { assignment: 'users', maintenance: 'tool', license: 'key', asset: 'box', employee: 'userPlus', system: 'refresh' };

    return `<div class="grid">
      <div class="section-head">
        <div>
          <h2>${greeting()}, ${esc(first)}</h2>
          <p>Here is what is happening across your IT estate today.</p>
        </div>
        <div class="row">
          <button class="btn btn-ghost btn-sm" data-action="export-assets">${svg('download')} Export assets</button>
          <button class="btn btn-primary btn-sm" data-action="new-asset">${svg('plus')} Add asset</button>
        </div>
      </div>

      <div class="kpi-grid kpi-grid-6">
        ${kpiCard({ icon: 'box', value: s.totalAssets, label: 'Total assets tracked', trend: s.available + ' ready' })}
        ${kpiCard({ icon: 'checkCircle', value: s.inUse, label: 'Currently in use', trend: Math.round((s.inUse / (s.totalAssets || 1)) * 100) + '%' })}
        ${kpiCard({ icon: 'layers', value: s.available, label: 'Available in stock' })}
        ${kpiCard({ icon: 'tool', value: s.underMaintenance, label: 'Under maintenance', trend: s.openTickets + ' open', trendWarn: true })}
        ${kpiCard({ icon: 'tag', value: shortMoney(s.totalValue), label: 'Total book value' })}
        ${kpiCard({ icon: 'alert', value: s.expiringWarranties, label: 'Warranties expiring · 90d', trendWarn: true, trend: '90 days' })}
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head">
            <div><h3>Asset distribution</h3><p>Lifecycle status across the estate</p></div>
            <span class="badge blue">${s.totalAssets} total</span>
          </div>
          <div class="card-pad">
            <div class="donut-wrap">
              ${donutChart(s.byStatus, s.totalAssets, 'Assets')}
              ${legendHTML(s.byStatus)}
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-head">
            <div><h3>Assets by category</h3><p>Hardware mix in inventory</p></div>
            <span class="badge gray">${byCat.length} types</span>
          </div>
          <div class="card-pad bars">${barsHTML(byCat)}</div>
        </div>
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head">
            <div><h3>Assignment activity</h3><p>Devices handed out over the last 6 months</p></div>
            <span class="badge green">${svg('activity')} trending up</span>
          </div>
          <div class="card-pad">
            ${areaChart(trend)}
            <div style="display:flex;justify-content:space-between;margin-top:8px" class="small muted">
              ${trend.map((t) => `<span>${esc(t.label)}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-head">
            <div><h3>Warranty watchlist</h3><p>Closest expiry dates</p></div>
            <button class="btn btn-ghost btn-sm" data-action="goto" data-route="assets">View all</button>
          </div>
          <div class="card-pad"><div class="detail-list">
            ${s.expiringSoon.map((a) => {
              const d = daysUntil(a.date);
              return `<div class="dl-row">
                <span style="color:var(--text-2)">${esc(a.name)}<span class="cell-sub" style="display:block">${esc(a.assignedTo)}</span></span>
                <span>${fmtDate(a.date)}<span class="cell-sub" style="display:block;color:${d <= 30 ? '#fca5a5' : '#8296bd'}">${d <= 0 ? 'Expired' : d + ' days left'}</span></span>
              </div>`;
            }).join('') || '<div class="muted small">No warranties tracked.</div>'}
          </div></div>
        </div>
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head">
            <div><h3>Recently added assets</h3><p>Latest additions to the inventory</p></div>
            <button class="btn btn-ghost btn-sm" data-action="goto" data-route="assets">Open inventory</button>
          </div>
          <div class="table-wrap">
            <table class="data">
              <thead><tr><th>Asset</th><th>Category</th><th>Status</th><th>Value</th></tr></thead>
              <tbody>
                ${recent.map((a) => `<tr style="cursor:pointer" data-action="view-asset" data-id="${a.id}">
                  <td><div class="cell-asset"><div class="cell-icon">${svg(catIcon(a.category))}</div>
                    <div><div class="cell-primary">${esc(a.name)}</div><div class="cell-sub mono">${esc(a.id)}</div></div></div></td>
                  <td class="muted">${esc(a.category)}</td>
                  <td>${badge(a.status)}</td>
                  <td class="cell-primary">${money(a.cost)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><div><h3>Activity feed</h3><p>Latest changes across modules</p></div></div>
          <div class="feed">
            ${(state.activity || []).slice(0, 7).map((a) => `<div class="feed-item">
              <div class="feed-icon">${svg(feedIcons[a.type] || 'activity')}</div>
              <div><b>${esc(a.message)}</b><span>${esc(a.time)}</span></div>
            </div>`).join('') || '<div class="dd-empty">No activity yet.</div>'}
          </div>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Assets
     ============================================================ */
  function filteredAssets() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    return state.assets.filter((a) => {
      const hay = [a.name, a.id, a.serial, a.brand, a.model, a.assignedName, a.location].join(' ').toLowerCase();
      return (!q || hay.indexOf(q) > -1) && (f.category === 'all' || a.category === f.category) && (f.status === 'all' || a.status === f.status);
    });
  }

  function assetRowHTML(a) {
    return `<tr>
      <td>
        <div class="cell-asset">
          <div class="cell-icon">${svg(catIcon(a.category))}</div>
          <div>
            <div class="cell-primary">${esc(a.name)}</div>
            <div class="cell-sub mono">${esc(a.id)} · ${esc(a.serial)}</div>
          </div>
        </div>
      </td>
      <td><span class="badge gray">${esc(a.category)}</span></td>
      <td>${a.assignedTo
        ? `<div class="person"><span class="avatar-sm">${esc(initials(a.assignedName))}</span><span>${esc(a.assignedName)}</span></div>`
        : '<span class="muted">Unassigned</span>'}</td>
      <td class="muted">${esc(a.location)}</td>
      <td>${badge(a.status)}</td>
      <td class="cell-primary">${money(a.cost)}</td>
      <td>
        <div class="row-actions">
          <button class="act-btn" data-action="view-asset" data-id="${a.id}" title="View asset">${svg('eye')}</button>
          <button class="act-btn" data-action="edit-asset" data-id="${a.id}" title="Edit asset">${svg('edit')}</button>
          <button class="act-btn danger" data-action="delete-asset" data-id="${a.id}" title="Delete asset">${svg('trash')}</button>
        </div>
      </td>
    </tr>`;
  }

  function assetRowsHTML() {
    const rows = filteredAssets();
    if (!rows.length) {
      return `<tr><td colspan="7">${emptyState('search', 'No matching assets', 'Try a different search term or clear the filters.', '<button class="btn btn-ghost btn-sm" data-action="clear-filters">Clear filters</button>')}</td></tr>`;
    }
    return rows.map(assetRowHTML).join('');
  }

  function refreshAssetRows() {
    const tbody = $('#assetsTbody');
    if (!tbody) return;
    tbody.innerHTML = assetRowsHTML();
    const cnt = $('#assetCount');
    if (cnt) cnt.textContent = filteredAssets().length + ' of ' + state.assets.length + ' assets';
  }

  VIEWS.assets = function () {
    const f = state.filters;
    const totalValue = state.assets.reduce((sum, a) => sum + Number(a.cost || 0), 0);
    return `<div class="grid">
      <div class="section-head">
        <div>
          <h2>Asset inventory</h2>
          <p>${state.assets.length} assets · ${money(totalValue)} book value · ${state.stats ? state.stats.available : 0} available</p>
        </div>
        <div class="row">
          <button class="btn btn-ghost btn-sm" data-action="export-assets">${svg('download')} Export CSV</button>
          <button class="btn btn-primary btn-sm" data-action="new-asset">${svg('plus')} Add asset</button>
        </div>
      </div>

      <div class="card">
        <div class="toolbar">
          <div class="search-mini">
            ${svg('search')}
            <input class="input" id="assetSearch" type="text" placeholder="Search name, tag, serial, person…" value="${esc(f.q)}" />
          </div>
          <select class="input" id="filterCategory" aria-label="Filter by category">
            <option value="all">All categories</option>
            ${options(CATEGORIES, f.category)}
          </select>
          <select class="input" id="filterStatus" aria-label="Filter by status">
            <option value="all">All statuses</option>
            ${options(STATUSES, f.status)}
          </select>
          <span class="muted small" id="assetCount" style="margin-left:auto">${filteredAssets().length} of ${state.assets.length} assets</span>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr>
              <th>Asset</th><th>Category</th><th>Assigned to</th><th>Location</th><th>Status</th><th>Value</th><th></th>
            </tr></thead>
            <tbody id="assetsTbody">${assetRowsHTML()}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Asset detail
     ============================================================ */
  VIEWS['asset-detail'] = function (route) {
    const a = state.assets.find((x) => x.id === route.param);
    if (!a) {
      return `<div class="card">${emptyState('box', 'Asset not found', 'This asset may have been removed from the inventory.', '<button class="btn btn-ghost btn-sm" data-action="goto" data-route="assets">Back to assets</button>')}</div>`;
    }
    const history = state.assignments.filter((x) => x.assetId === a.id);
    const tickets = state.maintenance.filter((x) => x.assetId === a.id);

    return `<div class="grid">
      <div class="row" style="gap:10px">
        <button class="btn btn-ghost btn-sm" data-action="goto" data-route="assets">${svg('arrowLeft')} Back to inventory</button>
      </div>

      <div class="card card-pad">
        <div class="between">
          <div class="detail-hero" style="margin-bottom:0">
            <div class="cell-icon">${svg(catIcon(a.category))}</div>
            <div>
              <h2>${esc(a.name)}</h2>
              <div class="sub mono">${esc(a.id)} · ${esc(a.serial)}</div>
              <div class="row" style="margin-top:9px">${badge(a.status)}${badge(a.condition)}<span class="badge gray">${esc(a.category)}</span></div>
            </div>
          </div>
          <div class="row">
            <button class="btn btn-ghost btn-sm" data-action="edit-asset" data-id="${a.id}">${svg('edit')} Edit</button>
            <button class="btn btn-danger btn-sm" data-action="delete-asset" data-id="${a.id}">${svg('trash')} Delete</button>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head"><div><h3>Specification</h3><p>Hardware identity</p></div></div>
          <div class="card-pad"><div class="detail-list">
            <div class="dl-row"><span>Brand</span><span>${esc(a.brand)}</span></div>
            <div class="dl-row"><span>Model</span><span>${esc(a.model)}</span></div>
            <div class="dl-row"><span>Serial number</span><span class="mono">${esc(a.serial)}</span></div>
            <div class="dl-row"><span>Category</span><span>${esc(a.category)}</span></div>
            <div class="dl-row"><span>Condition</span><span>${badge(a.condition)}</span></div>
          </div></div>
        </div>
        <div class="card">
          <div class="card-head"><div><h3>Procurement</h3><p>Purchase and warranty</p></div></div>
          <div class="card-pad"><div class="detail-list">
            <div class="dl-row"><span>Vendor</span><span>${esc(a.vendor)}</span></div>
            <div class="dl-row"><span>Purchase date</span><span>${fmtDate(a.purchaseDate)}</span></div>
            <div class="dl-row"><span>Purchase cost</span><span>${money(a.cost)}</span></div>
            <div class="dl-row"><span>Warranty expiry</span><span>${fmtDate(a.warrantyExpiry)}</span></div>
            <div class="dl-row"><span>Department</span><span>${esc(a.department)}</span></div>
          </div></div>
        </div>
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head"><div><h3>Deployment</h3><p>Where this asset sits today</p></div></div>
          <div class="card-pad"><div class="detail-list">
            <div class="dl-row"><span>Assigned to</span><span>${a.assignedTo ? esc(a.assignedName) : 'Unassigned'}</span></div>
            <div class="dl-row"><span>Location</span><span>${esc(a.location)}</span></div>
            <div class="dl-row"><span>Status</span><span>${badge(a.status)}</span></div>
            <div class="dl-row"><span>Assignment history</span><span>${history.length} record${history.length === 1 ? '' : 's'}</span></div>
          </div>
          ${!a.assignedTo && a.status === 'Available' ? `<button class="btn btn-primary btn-sm" style="margin-top:14px" data-action="new-assignment" data-id="${a.id}">${svg('userPlus')} Assign to employee</button>` : ''}
          </div>
        </div>
        <div class="card">
          <div class="card-head"><div><h3>Assignment history</h3><p>Past and current holders</p></div></div>
          <div class="card-pad"><div class="detail-list">
            ${history.length ? history.map((h) => `<div class="dl-row">
              <span>${esc(h.employeeName)}<span class="cell-sub" style="display:block">${fmtDate(h.assignedDate)}</span></span>
              <span>${badge(h.status)}</span>
            </div>`).join('') : '<div class="muted small">No assignment records.</div>'}
          </div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div><h3>Maintenance tickets</h3><p>Service history for this asset</p></div>
          <button class="btn btn-ghost btn-sm" data-action="new-ticket" data-id="${a.id}">${svg('plus')} Raise ticket</button>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Ticket</th><th>Issue</th><th>Priority</th><th>Technician</th><th>Reported</th><th>Status</th></tr></thead>
            <tbody>
              ${tickets.length ? tickets.map((t) => `<tr>
                <td class="mono">${esc(t.id)}</td>
                <td class="cell-primary">${esc(t.issue)}</td>
                <td>${badge(t.priority)}</td>
                <td class="muted">${esc(t.technician)}</td>
                <td class="muted">${fmtDate(t.reportedDate)}</td>
                <td>${badge(t.status)}</td>
              </tr>`).join('') : `<tr><td colspan="6">${emptyState('tool', 'No tickets yet', 'This asset has no maintenance history.')}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Assignments
     ============================================================ */
  VIEWS.assignments = function () {
    const active = state.assignments.filter((a) => a.status === 'Active').length;
    const overdue = state.assignments.filter((a) => a.status === 'Overdue').length;
    const returned = state.assignments.filter((a) => a.status === 'Returned').length;

    return `<div class="grid">
      <div class="section-head">
        <div><h2>Assignments</h2><p>Who has which device, and what is due back.</p></div>
        <div class="row">
          <button class="btn btn-primary btn-sm" data-action="new-assignment">${svg('plus')} New assignment</button>
        </div>
      </div>

      <div class="kpi-grid">
        ${kpiCard({ icon: 'layers', value: active, label: 'Active assignments', trend: 'in circulation' })}
        ${kpiCard({ icon: 'clock', value: overdue, label: 'Overdue returns', trendWarn: overdue > 0, trend: overdue ? 'needs follow up' : 'on track' })}
        ${kpiCard({ icon: 'checkCircle', value: returned, label: 'Returned to stock' })}
      </div>

      <div class="card">
        <div class="card-head">
          <div><h3>Assignment register</h3><p>Every hand-off recorded in the system</p></div>
          <span class="badge gray">${state.assignments.length} records</span>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Asset</th><th>Assigned to</th><th>Assigned</th><th>Due back</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${state.assignments.length ? state.assignments.map((a) => `<tr>
                <td>
                  <div class="cell-primary">${esc(a.assetName)}</div>
                  <div class="cell-sub mono">${esc(a.assetTag || a.assetId)}</div>
                </td>
                <td><div class="person"><span class="avatar-sm">${esc(initials(a.employeeName))}</span><span>${esc(a.employeeName)}</span></div></td>
                <td class="muted">${fmtDate(a.assignedDate)}</td>
                <td class="muted">${a.dueDate ? fmtDate(a.dueDate) : 'Open-ended'}</td>
                <td>${badge(a.status)}</td>
                <td>
                  <div class="row-actions">
                    ${a.status !== 'Returned' ? `<button class="btn btn-ghost btn-sm" data-action="return-assignment" data-id="${a.id}">Mark returned</button>` : '<span class="muted small">Completed</span>'}
                  </div>
                </td>
              </tr>`).join('') : `<tr><td colspan="6">${emptyState('layers', 'No assignments', 'Assign an available asset to an employee to get started.')}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Employees
     ============================================================ */
  function filteredEmployees() {
    const q = state.empQuery.trim().toLowerCase();
    if (!q) return state.employees;
    return state.employees.filter((e) => [e.name, e.email, e.department, e.role, e.location].join(' ').toLowerCase().indexOf(q) > -1);
  }

  function employeeCardHTML(e) {
    return `<div class="person-card">
      <div class="pc-top">
        <div class="avatar-lg">${esc(e.initials || initials(e.name))}</div>
        <div style="min-width:0">
          <h4>${esc(e.name)}</h4>
          <div class="role">${esc(e.role)}</div>
        </div>
        <span style="margin-left:auto">${badge(e.status)}</span>
      </div>
      <div class="pc-meta">
        <div><span>Department</span><b>${esc(e.department)}</b></div>
        <div><span>Location</span><b>${esc(e.location)}</b></div>
        <div><span>Email</span><b style="font-weight:400">${esc(e.email)}</b></div>
      </div>
      <div class="pc-foot">
        <span>${e.assetCount} asset${e.assetCount === 1 ? '' : 's'} assigned</span>
        <span class="muted">Since ${yearOf(e.joined)}</span>
      </div>
    </div>`;
  }

  function employeeGridHTML() {
    const list = filteredEmployees();
    if (!list.length) return emptyState('users', 'No people found', 'No employees match that search.');
    return list.map(employeeCardHTML).join('');
  }

  function refreshEmployeeGrid() {
    const grid = $('#empGrid');
    if (!grid) return;
    grid.innerHTML = employeeGridHTML();
    const cnt = $('#empCount');
    if (cnt) cnt.textContent = filteredEmployees().length + ' of ' + state.employees.length + ' people';
  }

  VIEWS.employees = function () {
    const byDept = {};
    state.employees.forEach((e) => { byDept[e.department] = (byDept[e.department] || 0) + 1; });
    return `<div class="grid">
      <div class="section-head">
        <div><h2>Employee directory</h2><p>${state.employees.length} people across ${Object.keys(byDept).length} departments.</p></div>
        <div class="row">
          <button class="btn btn-primary btn-sm" data-action="new-employee">${svg('userPlus')} Add employee</button>
        </div>
      </div>

      <div class="toolbar card" style="border-radius:var(--radius-lg)">
        <div class="search-mini">
          ${svg('search')}
          <input class="input" id="empSearch" type="text" placeholder="Search people, roles, departments…" value="${esc(state.empQuery)}" />
        </div>
        <span class="muted small" id="empCount" style="margin-left:auto">${filteredEmployees().length} of ${state.employees.length} people</span>
      </div>

      <div class="people-grid" id="empGrid">${employeeGridHTML()}</div>
    </div>`;
  };

  /* ============================================================
     Maintenance
     ============================================================ */
  VIEWS.maintenance = function () {
    const f = state.ticketFilter;
    const list = state.maintenance.filter((m) => f === 'all' || m.status === f);
    const open = state.maintenance.filter((m) => m.status === 'Open').length;
    const progress = state.maintenance.filter((m) => m.status === 'In Progress').length;
    const resolved = state.maintenance.filter((m) => m.status === 'Resolved').length;
    const high = state.maintenance.filter((m) => m.priority === 'High' && m.status !== 'Resolved').length;

    const tabs = [
      { key: 'all', label: 'All tickets' },
      { key: 'Open', label: 'Open' },
      { key: 'In Progress', label: 'In progress' },
      { key: 'Resolved', label: 'Resolved' }
    ];

    return `<div class="grid">
      <div class="section-head">
        <div><h2>Maintenance</h2><p>Repairs, diagnostics and service tickets.</p></div>
        <div class="row">
          <button class="btn btn-primary btn-sm" data-action="new-ticket">${svg('plus')} Raise ticket</button>
        </div>
      </div>

      <div class="kpi-grid">
        ${kpiCard({ icon: 'alert', value: open, label: 'Open tickets', trendWarn: true, trend: high + ' high priority' })}
        ${kpiCard({ icon: 'tool', value: progress, label: 'In progress' })}
        ${kpiCard({ icon: 'checkCircle', value: resolved, label: 'Resolved' })}
        ${kpiCard({ icon: 'box', value: state.stats ? state.stats.underMaintenance : 0, label: 'Assets in service' })}
      </div>

      <div class="card">
        <div class="toolbar" style="justify-content:space-between">
          <div class="tabs">
            ${tabs.map((t) => `<button class="tab${f === t.key ? ' active' : ''}" data-action="ticket-filter" data-value="${t.key}">${t.label}</button>`).join('')}
          </div>
          <span class="muted small">${list.length} ticket${list.length === 1 ? '' : 's'}</span>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Ticket</th><th>Asset</th><th>Issue</th><th>Priority</th><th>Technician</th><th>Reported</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${list.length ? list.map((t) => `<tr>
                <td class="mono">${esc(t.id)}</td>
                <td><div class="cell-primary">${esc(t.assetName)}</div><div class="cell-sub mono">${esc(t.assetId)}</div></td>
                <td><div class="cell-primary">${esc(t.issue)}</div><div class="cell-sub">${esc(t.notes || '')}</div></td>
                <td>${badge(t.priority)}</td>
                <td class="muted">${esc(t.technician)}</td>
                <td class="muted">${fmtDate(t.reportedDate)}</td>
                <td>${badge(t.status)}</td>
                <td><div class="row-actions"><button class="btn btn-ghost btn-sm" data-action="update-ticket" data-id="${t.id}">Update</button></div></td>
              </tr>`).join('') : `<tr><td colspan="8">${emptyState('tool', 'No tickets in this view', 'Change the filter or raise a new maintenance ticket.')}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Licenses
     ============================================================ */
  VIEWS.licenses = function () {
    const seats = state.licenses.reduce((s, l) => s + l.seats, 0);
    const used = state.licenses.reduce((s, l) => s + l.used, 0);
    const spend = state.licenses.reduce((s, l) => s + Number(l.annualCost || 0), 0);
    const util = seats ? Math.round((used / seats) * 100) : 0;

    const soonCount = state.licenses.filter((l) => { const d = daysUntil(l.renewalDate); return d >= 0 && d <= 90; }).length;
    return `<div class="grid">
      <div class="section-head">
        <div><h2>Software licenses</h2><p>Seat utilisation and renewal dates across vendors.</p></div>
      </div>

      <div class="kpi-grid">
        ${kpiCard({ icon: 'key', value: state.licenses.length, label: 'License contracts' })}
        ${kpiCard({ icon: 'users', value: used + ' / ' + seats, label: 'Seats allocated', trend: util + '% used', trendWarn: util > 90 })}
        ${kpiCard({ icon: 'tag', value: shortMoney(spend), label: 'Annual license spend' })}
        ${kpiCard({ icon: 'calendar', value: soonCount, label: 'Renewing · 90 days', trendWarn: true, trend: 'plan ahead' })}
      </div>

      <div class="card">
        <div class="card-head"><div><h3>License register</h3><p>Seat usage and renewal planning</p></div></div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>License</th><th>Owner</th><th style="min-width:190px">Seat utilisation</th><th>Renewal</th><th>Annual cost</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${state.licenses.map((l) => {
                const pct = l.seats ? Math.round((l.used / l.seats) * 100) : 0;
                const cls = pct >= 95 ? 'danger' : pct >= 80 ? 'warn' : '';
                const d = daysUntil(l.renewalDate);
                return `<tr>
                  <td><div class="cell-primary">${esc(l.name)}</div><div class="cell-sub">${esc(l.vendor)}</div></td>
                  <td class="muted">${esc(l.owner)}</td>
                  <td>
                    <div class="row" style="gap:9px;flex-wrap:nowrap">
                      <div class="progress ${cls}" style="flex:1"><span style="width:${pct}%"></span></div>
                      <span class="small muted" style="width:74px;text-align:right">${l.used}/${l.seats} · ${pct}%</span>
                    </div>
                  </td>
                  <td class="muted">${fmtDate(l.renewalDate)}<div class="cell-sub" style="color:${d <= 60 ? '#fca5a5' : '#8296bd'}">${d <= 0 ? 'due now' : 'in ' + d + ' days'}</div></td>
                  <td class="cell-primary">${money(l.annualCost)}</td>
                  <td>${badge(l.status)}</td>
                  <td><div class="row-actions"><button class="act-btn" data-action="edit-license" data-id="${l.id}" title="Edit license">${svg('edit')}</button></div></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Vendors
     ============================================================ */
  VIEWS.vendors = function () {
    const totalAssets = state.vendors.reduce((s, v) => s + Number(v.assets || 0), 0);
    return `<div class="grid">
      <div class="section-head">
        <div><h2>Vendors</h2><p>${state.vendors.length} suppliers · ${totalAssets} assets sourced.</p></div>
        <div class="row">
          <button class="btn btn-ghost btn-sm" data-action="export-vendors">${svg('download')} Export CSV</button>
        </div>
      </div>

      <div class="people-grid" style="grid-template-columns:repeat(auto-fill,minmax(285px,1fr))">
        ${state.vendors.map((v) => `<div class="vendor-card">
          <div class="vc-top">
            <div class="vendor-logo">${esc(initials(v.name))}</div>
            ${badge(v.status)}
          </div>
          <h4>${esc(v.name)}</h4>
          <div class="cat">${esc(v.category)} supplier</div>
          <div class="vc-info">
            <span>${svg('users')} ${esc(v.contact)}</span>
            <span>${svg('mail')} ${esc(v.email)}</span>
            <span>${svg('phone')} ${esc(v.phone)}</span>
          </div>
          <div class="pc-foot" style="border-top:1px solid var(--border);margin-top:15px;padding-top:13px;display:flex;justify-content:space-between;align-items:center">
            <span class="stars">${'★'.repeat(Math.round(v.rating))}${'☆'.repeat(5 - Math.round(v.rating))}<span class="rating-num">${v.rating.toFixed(1)}</span></span>
            <span class="muted small">${v.assets} assets</span>
          </div>
        </div>`).join('')}
      </div>
    </div>`;
  };

  /* ============================================================
     Reports
     ============================================================ */
  VIEWS.reports = function () {
    const s = state.stats;
    if (!s) return `<div class="skeleton" style="height:240px"></div>`;
    const byCat = s.byCategory.filter((c) => c.value > 0).sort((a, b) => b.value - a.value);
    const byDept = s.byDepartment.slice().sort((a, b) => b.value - a.value);
    const licenseBars = state.licenses.map((l) => ({ label: l.name, value: l.seats ? Math.round((l.used / l.seats) * 100) : 0 }));
    const util = s.licenseSeats ? Math.round((s.licenseUsed / s.licenseSeats) * 100) : 0;
    const avgAge = state.assets.length
      ? (state.assets.reduce((sum, a) => sum + (new Date() - new Date(a.purchaseDate)) / 31557600000, 0) / state.assets.length).toFixed(1)
      : '0';

    return `<div class="grid">
      <div class="section-head">
        <div><h2>Reports &amp; insights</h2><p>Estate composition, utilisation and spend at a glance.</p></div>
        <div class="row">
          <button class="btn btn-ghost btn-sm" data-action="export-assets">${svg('download')} Assets CSV</button>
          <button class="btn btn-ghost btn-sm" data-action="export-licenses">${svg('download')} Licenses CSV</button>
        </div>
      </div>

      <div class="kpi-grid">
        ${kpiCard({ icon: 'tag', value: shortMoney(s.totalValue), label: 'Total asset value' })}
        ${kpiCard({ icon: 'checkCircle', value: Math.round((s.inUse / (s.totalAssets || 1)) * 100) + '%', label: 'Utilisation rate' })}
        ${kpiCard({ icon: 'key', value: util + '%', label: 'License seats used' })}
        ${kpiCard({ icon: 'clock', value: avgAge + ' yrs', label: 'Average asset age' })}
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head"><div><h3>Inventory by category</h3><p>Distribution of tracked hardware</p></div></div>
          <div class="card-pad bars">${barsHTML(byCat)}</div>
        </div>
        <div class="card">
          <div class="card-head"><div><h3>Lifecycle split</h3><p>Status share of the estate</p></div></div>
          <div class="card-pad">
            <div class="donut-wrap">${donutChart(s.byStatus, s.totalAssets, 'Assets')}${legendHTML(s.byStatus)}</div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="card">
          <div class="card-head"><div><h3>Assets by department</h3><p>Where the hardware lives</p></div></div>
          <div class="card-pad bars">${barsHTML(byDept)}</div>
        </div>
        <div class="card">
          <div class="card-head"><div><h3>License utilisation</h3><p>Seats consumed per contract (%)</p></div></div>
          <div class="card-pad bars bars-wide">${barsHTML(licenseBars)}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div><h3>Warranty exposure</h3><p>Assets with the nearest expiry dates</p></div>
          <span class="badge amber">${s.expiringWarranties} within 90 days</span>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Asset</th><th>Asset tag</th><th>Assigned to</th><th>Warranty expiry</th><th>Days left</th></tr></thead>
            <tbody>
              ${s.expiringSoon.map((a) => {
                const d = daysUntil(a.date);
                return `<tr>
                  <td class="cell-primary">${esc(a.name)}</td>
                  <td class="mono muted">${esc(a.id)}</td>
                  <td>${esc(a.assignedTo)}</td>
                  <td class="muted">${fmtDate(a.date)}</td>
                  <td>${d <= 30 ? `<span class="badge red">${d} days</span>` : `<span class="badge amber">${d} days</span>`}</td>
                </tr>`;
              }).join('') || '<tr><td colspan="5" class="muted" style="text-align:center;padding:30px">No warranties expiring soon.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Settings
     ============================================================ */
  const PREF_DEFAULTS = { emailAlerts: true, maintenanceAlerts: true, warrantyAlerts: true, weeklyDigest: false };
  const prefVal = (k) => (state.prefs[k] === undefined ? PREF_DEFAULTS[k] : state.prefs[k]);

  VIEWS.settings = function () {
    const u = state.user;
    const rows = [
      { key: 'emailAlerts', title: 'Email notifications', desc: 'Send assignment and return confirmations by email.' },
      { key: 'maintenanceAlerts', title: 'Maintenance alerts', desc: 'Notify me when a ticket is raised or escalated.' },
      { key: 'warrantyAlerts', title: 'Warranty reminders', desc: 'Surface assets expiring within the next 90 days.' },
      { key: 'weeklyDigest', title: 'Weekly digest', desc: 'A Monday summary of inventory and license changes.' }
    ];

    return `<div class="grid">
      <div class="section-head">
        <div><h2>Settings</h2><p>Profile, preferences and demo data controls.</p></div>
      </div>

      <div class="settings-grid">
        <div class="card">
          <div class="card-head"><div><h3>Profile</h3><p>Signed-in administrator</p></div><span class="badge green">Active</span></div>
          <div class="card-pad">
            <div style="display:flex;gap:16px;align-items:center">
              <div class="avatar" style="width:64px;height:64px;border-radius:18px;font-size:22px">${esc(u.initials || initials(u.name))}</div>
              <div>
                <div style="font-family:var(--font-display);font-size:18px;font-weight:600">${esc(u.name)}</div>
                <div class="muted small">${esc(u.email)}</div>
              </div>
            </div>
            <div class="detail-list" style="margin-top:20px">
              <div class="dl-row"><span>Role</span><span>${esc(u.role || 'IT Administrator')}</span></div>
              <div class="dl-row"><span>Department</span><span>${esc(u.department || 'IT Support')}</span></div>
              <div class="dl-row"><span>Workspace</span><span>Progience · demo</span></div>
              <div class="dl-row"><span>Session</span><span class="mono">${esc((localStorage.getItem('itam_token') || '').slice(0, 10))}…</span></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><div><h3>Notification preferences</h3><p>Stored locally in this browser</p></div></div>
          <div class="card-pad" style="padding-top:6px">
            ${rows.map((r) => `<div class="setting-row">
              <div><b>${r.title}</b><span>${r.desc}</span></div>
              <button class="switch${prefVal(r.key) ? ' on' : ''}" data-action="toggle-pref" data-key="${r.key}" aria-label="${r.title}"></button>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="settings-grid">
        <div class="card">
          <div class="card-head"><div><h3>Demo data</h3><p>In-memory dataset · resets on server restart</p></div></div>
          <div class="card-pad">
            <p class="small" style="color:var(--text-3);line-height:1.7">
              This workspace runs on seeded dummy data with no database connected. Every change is held in server memory,
              so restarting the API restores the original 24 assets, 10 employees and related records.
            </p>
            <div class="row" style="margin-top:16px">
              <button class="btn btn-ghost btn-sm" data-action="reload-data">${svg('refresh')} Reload data</button>
              <button class="btn btn-danger btn-sm" data-action="reset-demo">${svg('trash')} Reset demo state</button>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><div><h3>Session</h3><p>Authentication</p></div></div>
          <div class="card-pad">
            <p class="small" style="color:var(--text-3);line-height:1.7">You are signed in with the demo administrator account. Signing out clears the local session token.</p>
            <button class="btn btn-ghost btn-sm" style="margin-top:16px" data-action="logout">${svg('logout')} Sign out</button>
          </div>
        </div>
      </div>
    </div>`;
  };

  /* ============================================================
     Modal forms
     ============================================================ */
  function formValues(form) {
    const out = {};
    new FormData(form).forEach((v, k) => { out[k] = typeof v === 'string' ? v.trim() : v; });
    return out;
  }

  openAssetModal = function (id) {
    const a = id ? state.assets.find((x) => x.id === id) : null;
    const v = a || {};
    const body = `<form id="modalForm" class="form-grid">
      <div class="field full"><label>Asset name *</label>
        <input class="input" name="name" required placeholder="e.g. Dell Latitude 7440" value="${esc(v.name || '')}" /></div>

      <div class="field"><label>Category</label>
        <select class="select" name="category">${options(CATEGORIES, v.category || 'Laptop')}</select></div>
      <div class="field"><label>Status</label>
        <select class="select" name="status">${options(STATUSES, v.status || 'Available')}</select></div>

      <div class="field"><label>Brand</label>
        <input class="input" name="brand" placeholder="Dell" value="${esc(v.brand || '')}" /></div>
      <div class="field"><label>Model</label>
        <input class="input" name="model" placeholder="Latitude 7440" value="${esc(v.model || '')}" /></div>

      <div class="field"><label>Serial number</label>
        <input class="input" name="serial" placeholder="Auto-generated if blank" value="${esc(v.serial || '')}" /></div>
      <div class="field"><label>Condition</label>
        <select class="select" name="condition">${options(CONDITIONS, v.condition || 'Good')}</select></div>

      <div class="field"><label>Purchase date</label>
        <input class="input" type="date" name="purchaseDate" value="${esc(v.purchaseDate || todayISO())}" /></div>
      <div class="field"><label>Purchase cost (₹)</label>
        <input class="input" type="number" min="0" step="100" name="cost" placeholder="75000" value="${v.cost != null ? esc(v.cost) : ''}" /></div>

      <div class="field"><label>Warranty expiry</label>
        <input class="input" type="date" name="warrantyExpiry" value="${esc(v.warrantyExpiry || plusYearsISO(3))}" /></div>
      <div class="field"><label>Vendor</label>
        <select class="select" name="vendor">${options(VENDOR_NAMES, v.vendor || 'Dell Technologies')}</select></div>

      <div class="field"><label>Location</label>
        <select class="select" name="location">${options(LOCATIONS, v.location || 'Hyderabad HQ')}</select></div>
      <div class="field"><label>Department</label>
        <select class="select" name="department">${options(DEPARTMENTS, v.department || 'IT Support')}</select></div>

      <div class="field full"><label>Assign to employee</label>
        <select class="select" name="assignedTo">
          <option value="">— Keep unassigned —</option>
          ${options(state.employees.map((e) => ({ value: e.id, label: e.name + ' · ' + e.department })), v.assignedTo || '')}
        </select>
        <div class="form-hint">Assigning a device automatically sets its status to “In Use”.</div>
      </div>
    </form>`;

    openModal(modalShell({
      title: a ? 'Edit asset' : 'Add a new asset',
      sub: a ? a.id + ' · ' + (a.serial || 'no serial') : 'Register hardware in the inventory',
      wide: true,
      body,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-primary" id="modalSubmit">${a ? 'Save changes' : 'Create asset'}</button>`
    }));

    $('#modalSubmit').addEventListener('click', async () => {
      const form = $('#modalForm');
      if (!form.reportValidity()) return;
      const data = formValues(form);
      if (!data.assignedTo) data.assignedTo = null;
      data.cost = Number(data.cost || 0);
      const btn = $('#modalSubmit');
      btn.disabled = true; btn.textContent = 'Saving…';
      try {
        if (a) await api('/api/assets/' + a.id, { method: 'PUT', body: JSON.stringify(data) });
        else await api('/api/assets', { method: 'POST', body: JSON.stringify(data) });
        closeModal();
        await loadAll();
        render();
        toast(a ? 'Asset updated successfully.' : 'Asset added to inventory.', 'success');
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false; btn.textContent = a ? 'Save changes' : 'Create asset';
      }
    });
  };

  openAssignmentModal = function (assetId) {
    const available = state.assets.filter((a) => a.status === 'Available' && !a.assignedTo);
    if (!available.length) { toast('No available assets. Return or add an asset first.', 'error'); return; }

    const body = `<form id="modalForm" class="form-grid">
      <div class="field full"><label>Asset *</label>
        <select class="select" name="assetId" required>
          ${options(available.map((a) => ({ value: a.id, label: a.name + ' · ' + a.id })), assetId || (available[0] && available[0].id))}
        </select></div>
      <div class="field full"><label>Assign to *</label>
        <select class="select" name="employeeId" required>
          ${options(state.employees.map((e) => ({ value: e.id, label: e.name + ' · ' + e.department })))}
        </select></div>
      <div class="field"><label>Due back</label>
        <input class="input" type="date" name="dueDate" /></div>
      <div class="field"><label>Notes</label>
        <input class="input" name="notes" placeholder="e.g. Primary work laptop" /></div>
    </form>`;

    openModal(modalShell({
      title: 'New assignment',
      sub: 'Hand an available asset to an employee',
      body,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-primary" id="modalSubmit">Create assignment</button>`
    }));

    $('#modalSubmit').addEventListener('click', async () => {
      const form = $('#modalForm');
      if (!form.reportValidity()) return;
      const data = formValues(form);
      if (!data.dueDate) data.dueDate = null;
      const btn = $('#modalSubmit');
      btn.disabled = true; btn.textContent = 'Assigning…';
      try {
        await api('/api/assignments', { method: 'POST', body: JSON.stringify(data) });
        closeModal();
        await loadAll();
        render();
        toast('Asset assigned successfully.', 'success');
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false; btn.textContent = 'Create assignment';
      }
    });
  };

  openEmployeeModal = function () {
    const body = `<form id="modalForm" class="form-grid">
      <div class="field"><label>Full name *</label>
        <input class="input" name="name" required placeholder="e.g. Kavya Sharma" /></div>
      <div class="field"><label>Work email *</label>
        <input class="input" type="email" name="email" required placeholder="name@progience.com" /></div>
      <div class="field"><label>Role</label>
        <input class="input" name="role" placeholder="e.g. Systems Engineer" /></div>
      <div class="field"><label>Department</label>
        <select class="select" name="department">${options(DEPARTMENTS, 'Engineering')}</select></div>
      <div class="field full"><label>Location</label>
        <select class="select" name="location">${options(LOCATIONS, 'Hyderabad HQ')}</select></div>
    </form>`;

    openModal(modalShell({
      title: 'Add employee',
      sub: 'Create a directory entry for device assignment',
      body,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-primary" id="modalSubmit">Add employee</button>`
    }));

    $('#modalSubmit').addEventListener('click', async () => {
      const form = $('#modalForm');
      if (!form.reportValidity()) return;
      const data = formValues(form);
      const btn = $('#modalSubmit');
      btn.disabled = true; btn.textContent = 'Saving…';
      try {
        await api('/api/employees', { method: 'POST', body: JSON.stringify(data) });
        closeModal();
        await loadAll();
        render();
        toast('Employee added to the directory.', 'success');
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false; btn.textContent = 'Add employee';
      }
    });
  };

  openTicketModal = function (id, presetAssetId) {
    const t = id ? state.maintenance.find((m) => m.id === id) : null;

    if (t) {
      const body = `<form id="modalForm" class="form-grid">
        <div class="field full"><label>Ticket</label>
          <div class="input" style="display:flex;justify-content:space-between;align-items:center;pointer-events:none">
            <span class="mono">${esc(t.id)}</span><span class="muted small">${esc(t.assetName)}</span>
          </div></div>
        <div class="field full"><label>Issue</label>
          <div class="input" style="pointer-events:none;color:var(--text-3)">${esc(t.issue)}</div></div>
        <div class="field"><label>Status</label>
          <select class="select" name="status">${options(['Open', 'In Progress', 'Resolved'], t.status)}</select></div>
        <div class="field"><label>Repair cost (₹)</label>
          <input class="input" type="number" min="0" step="100" name="cost" value="${esc(t.cost || 0)}" /></div>
        <div class="field full"><label>Notes</label>
          <textarea class="textarea" name="notes" rows="3" placeholder="Work done, parts ordered…">${esc(t.notes || '')}</textarea></div>
        <div class="field full"><div class="form-hint">Marking a ticket resolved returns the asset to “In Use” or “Available”.</div></div>
      </form>`;

      openModal(modalShell({
        title: 'Update ticket',
        sub: t.id + ' · ' + t.priority + ' priority',
        body,
        foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
               <button class="btn btn-primary" id="modalSubmit">Save update</button>`
      }));

      $('#modalSubmit').addEventListener('click', async () => {
        const data = formValues($('#modalForm'));
        data.cost = Number(data.cost || 0);
        const btn = $('#modalSubmit');
        btn.disabled = true; btn.textContent = 'Saving…';
        try {
          await api('/api/maintenance/' + t.id, { method: 'PUT', body: JSON.stringify(data) });
          closeModal();
          await loadAll();
          render();
          toast('Ticket updated. Asset status synced.', 'success');
        } catch (err) {
          toast(err.message, 'error');
          btn.disabled = false; btn.textContent = 'Save update';
        }
      });
      return;
    }

    const body = `<form id="modalForm" class="form-grid">
      <div class="field full"><label>Asset *</label>
        <select class="select" name="assetId" required>
          ${options(state.assets.map((a) => ({ value: a.id, label: a.name + ' · ' + a.id + ' (' + a.status + ')' })), presetAssetId || '')}
        </select></div>
      <div class="field full"><label>Issue description *</label>
        <input class="input" name="issue" required placeholder="e.g. Screen flickering on boot" /></div>
      <div class="field"><label>Priority</label>
        <select class="select" name="priority">${options(['High', 'Medium', 'Low'], 'Medium')}</select></div>
      <div class="field"><label>Technician</label>
        <select class="select" name="technician">${options(TECHNICIANS, TECHNICIANS[0])}</select></div>
      <div class="field full"><label>Notes</label>
        <textarea class="textarea" name="notes" rows="3" placeholder="Symptoms, attempted fixes…"></textarea></div>
    </form>`;

    openModal(modalShell({
      title: 'Raise maintenance ticket',
      sub: 'Log a fault and put the asset into service',
      body,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-primary" id="modalSubmit">Create ticket</button>`
    }));

    $('#modalSubmit').addEventListener('click', async () => {
      const form = $('#modalForm');
      if (!form.reportValidity()) return;
      const data = formValues(form);
      const btn = $('#modalSubmit');
      btn.disabled = true; btn.textContent = 'Creating…';
      try {
        await api('/api/maintenance', { method: 'POST', body: JSON.stringify(data) });
        closeModal();
        await loadAll();
        render();
        toast('Maintenance ticket created.', 'success');
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false; btn.textContent = 'Create ticket';
      }
    });
  };

  openLicenseModal = function (id) {
    const l = state.licenses.find((x) => x.id === id);
    if (!l) return;
    const body = `<form id="modalForm" class="form-grid">
      <div class="field full"><label>License name</label>
        <input class="input" name="name" value="${esc(l.name)}" required /></div>
      <div class="field"><label>Vendor</label>
        <input class="input" name="vendor" value="${esc(l.vendor)}" /></div>
      <div class="field"><label>Owner team</label>
        <select class="select" name="owner">${options(DEPARTMENTS, l.owner)}</select></div>
      <div class="field"><label>Total seats</label>
        <input class="input" type="number" min="1" name="seats" value="${esc(l.seats)}" /></div>
      <div class="field"><label>Seats used</label>
        <input class="input" type="number" min="0" name="used" value="${esc(l.used)}" /></div>
      <div class="field"><label>Renewal date</label>
        <input class="input" type="date" name="renewalDate" value="${esc(l.renewalDate)}" /></div>
      <div class="field"><label>Annual cost (₹)</label>
        <input class="input" type="number" min="0" step="1000" name="annualCost" value="${esc(l.annualCost)}" /></div>
      <div class="field full"><label>Status</label>
        <select class="select" name="status">${options(['Active', 'Expiring Soon', 'Expired'], l.status)}</select></div>
    </form>`;

    openModal(modalShell({
      title: 'Edit license',
      sub: l.id + ' · ' + l.vendor,
      body,
      foot: `<button class="btn btn-ghost" data-action="close-modal">Cancel</button>
             <button class="btn btn-primary" id="modalSubmit">Save license</button>`
    }));

    $('#modalSubmit').addEventListener('click', async () => {
      const form = $('#modalForm');
      if (!form.reportValidity()) return;
      const data = formValues(form);
      data.seats = Number(data.seats);
      data.used = Number(data.used);
      data.annualCost = Number(data.annualCost);
      if (data.used > data.seats) { toast('Seats used cannot exceed total seats.', 'error'); return; }
      const btn = $('#modalSubmit');
      btn.disabled = true; btn.textContent = 'Saving…';
      try {
        await api('/api/licenses/' + l.id, { method: 'PUT', body: JSON.stringify(data) });
        closeModal();
        await loadAll();
        render();
        toast('License updated.', 'success');
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false; btn.textContent = 'Save license';
      }
    });
  };

  returnAssignment = function (id) {
    const a = state.assignments.find((x) => x.id === id);
    if (!a) return;
    confirmDialog({
      title: 'Mark as returned?',
      sub: a.id,
      message: `${a.assetName} will be returned by ${a.employeeName} and moved back to Available stock.`,
      confirmLabel: 'Mark returned',
      onConfirm: async () => {
        try {
          await api('/api/assignments/' + id + '/return', { method: 'PUT' });
          await loadAll();
          render();
          toast('Asset returned to stock.', 'success');
        } catch (err) { toast(err.message, 'error'); }
      }
    });
  };

  deleteAsset = function (id) {
    const a = state.assets.find((x) => x.id === id);
    if (!a) return;
    confirmDialog({
      title: 'Remove asset?',
      sub: a.id + ' · ' + a.name,
      message: 'This permanently removes the asset along with its assignment and maintenance history from the demo dataset.',
      confirmLabel: 'Delete asset',
      onConfirm: async () => {
        try {
          await api('/api/assets/' + id, { method: 'DELETE' });
          await loadAll();
          navigate('/assets');
          toast('Asset removed from inventory.', 'success');
        } catch (err) { toast(err.message, 'error'); }
      }
    });
  };

  /* ============================================================
     CSV exports
     ============================================================ */
  function exportAssets() {
    downloadCSV('progience-assets.csv', [
      ['Asset ID', 'Name', 'Category', 'Brand', 'Model', 'Serial', 'Status', 'Condition', 'Assigned To', 'Location', 'Department', 'Vendor', 'Purchase Date', 'Cost (INR)', 'Warranty Expiry'],
      ...state.assets.map((a) => [a.id, a.name, a.category, a.brand, a.model, a.serial, a.status, a.condition, a.assignedName || 'Unassigned', a.location, a.department, a.vendor, a.purchaseDate, a.cost, a.warrantyExpiry])
    ]);
  }
  function exportLicenses() {
    downloadCSV('progience-licenses.csv', [
      ['License ID', 'Name', 'Vendor', 'Owner', 'Seats', 'Used', 'Utilisation %', 'Renewal Date', 'Annual Cost (INR)', 'Status'],
      ...state.licenses.map((l) => [l.id, l.name, l.vendor, l.owner, l.seats, l.used, l.seats ? Math.round((l.used / l.seats) * 100) : 0, l.renewalDate, l.annualCost, l.status])
    ]);
  }
  function exportVendors() {
    downloadCSV('progience-vendors.csv', [
      ['Vendor ID', 'Name', 'Category', 'Contact', 'Email', 'Phone', 'Rating', 'Assets', 'Status'],
      ...state.vendors.map((v) => [v.id, v.name, v.category, v.contact, v.email, v.phone, v.rating, v.assets, v.status])
    ]);
  }

  /* ============================================================
     Delegated actions
     ============================================================ */
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const id = el.dataset.id;

    switch (action) {
      case 'logout': logout(); break;
      case 'close-modal': closeModal(); break;
      case 'goto': navigate('/' + el.dataset.route); break;

      case 'new-asset': openAssetModal(); break;
      case 'edit-asset': openAssetModal(id); break;
      case 'view-asset': navigate('/assets/' + id); break;
      case 'delete-asset': deleteAsset(id); break;
      case 'export-assets': exportAssets(); break;
      case 'clear-filters':
        state.filters = { q: '', category: 'all', status: 'all' };
        render();
        break;

      case 'new-assignment': openAssignmentModal(id); break;
      case 'return-assignment': returnAssignment(id); break;

      case 'new-employee': openEmployeeModal(); break;

      case 'new-ticket': openTicketModal(null, id); break;
      case 'update-ticket': openTicketModal(id); break;
      case 'ticket-filter':
        state.ticketFilter = el.dataset.value;
        render();
        break;

      case 'edit-license': openLicenseModal(id); break;
      case 'export-licenses': exportLicenses(); break;
      case 'export-vendors': exportVendors(); break;

      case 'toggle-pref': {
        const key = el.dataset.key;
        state.prefs[key] = !prefVal(key);
        localStorage.setItem('itam_prefs', JSON.stringify(state.prefs));
        el.classList.toggle('on', state.prefs[key]);
        break;
      }

      case 'reload-data':
        loadAll().then(render).then(() => toast('Data reloaded.', 'success')).catch((err) => toast(err.message, 'error'));
        break;

      case 'reset-demo':
        confirmDialog({
          title: 'Reset demo data?',
          message: 'All changes made in this session will be discarded and the original seeded dataset restored.',
          confirmLabel: 'Reset data',
          onConfirm: async () => {
            try {
              const res = await api('/api/reset', { method: 'POST' });
              await loadAll();
              render();
              toast(res.message || 'Demo data restored.', 'success');
            } catch (err) { toast(err.message, 'error'); }
          }
        });
        break;
    }
  });

  /* ============================================================
     Live filters + search
     ============================================================ */
  document.addEventListener('input', function (e) {
    if (e.target.id === 'assetSearch') {
      state.filters.q = e.target.value;
      refreshAssetRows();
    } else if (e.target.id === 'empSearch') {
      state.empQuery = e.target.value;
      refreshEmployeeGrid();
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'filterCategory') {
      state.filters.category = e.target.value;
      refreshAssetRows();
    } else if (e.target.id === 'filterStatus') {
      state.filters.status = e.target.value;
      refreshAssetRows();
    }
  });

  const globalSearch = $('#globalSearch');
  globalSearch.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    const q = e.target.value.trim();
    state.filters.q = q;
    if (currentRoute().name === 'assets') {
      const input = document.getElementById('assetSearch');
      if (input) input.value = q;
      refreshAssetRows();
    } else {
      navigate('/assets');
    }
    if (q) toast('Showing assets matching “' + q + '”', 'info');
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      globalSearch.focus();
      globalSearch.select();
    }
  });

  /* ============================================================
     Sidebar / refresh
     ============================================================ */
  const sidebar = $('#sidebar');
  const overlay = $('#sidebarOverlay');
  $('#hamburger').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
  navRoot.addEventListener('click', (e) => {
    if (e.target.closest('.nav-item')) {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    }
  });

  $('#refreshBtn').addEventListener('click', async () => {
    const btn = $('#refreshBtn');
    btn.style.opacity = '.5';
    try {
      await loadAll();
      render();
      toast('Workspace refreshed.', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      btn.style.opacity = '';
    }
  });

  /* ============================================================
     Boot
     ============================================================ */
  async function init() {
    renderUserCard();
    viewEl.innerHTML = `<div class="grid">
      <div class="skeleton" style="height:38px;width:280px"></div>
      <div class="kpi-grid">
        ${Array.from({ length: 6 }).map(() => '<div class="skeleton" style="height:132px"></div>').join('')}
      </div>
      <div class="skeleton" style="height:300px"></div>
    </div>`;
    try {
      await loadAll();
      render();
    } catch (err) {
      viewEl.innerHTML = `<div class="card">${emptyState('alert', 'Could not load your workspace', err.message + ' — make sure the API server is running on this port.', '<button class="btn btn-primary btn-sm" data-action="reload-data">Try again</button>')}</div>`;
    }
  }

  init();
})();
