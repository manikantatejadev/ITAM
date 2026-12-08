const { CATEGORIES, DEPARTMENTS } = require('../config');
const store = require('../db/store');

const getStats = (req, res) => {
  const today = new Date();
  const in90 = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);

  const totalAssets = store.assets.length;
  const inUse = store.assets.filter((a) => a.status === 'In Use').length;
  const available = store.assets.filter((a) => a.status === 'Available').length;
  const underMaintenance = store.assets.filter((a) => a.status === 'Under Maintenance').length;
  const retired = store.assets.filter((a) => a.status === 'Retired').length;

  const expiringWarranties = store.assets.filter((a) => {
    const d = new Date(a.warrantyExpiry);
    return d >= today && d <= in90;
  }).length;

  const totalValue = store.assets.reduce((sum, a) => sum + Number(a.cost || 0), 0);
  const openTickets = store.maintenance.filter((m) => m.status !== 'Resolved').length;
  const activeAssignments = store.assignments.filter((a) => a.status === 'Active').length;
  const licenseSeats = store.licenses.reduce((s, l) => s + l.seats, 0);
  const licenseUsed = store.licenses.reduce((s, l) => s + l.used, 0);

  const byCategory = CATEGORIES.map((cat) => ({
    label: cat,
    value: store.assets.filter((a) => a.category === cat).length,
  }));

  const byDepartment = DEPARTMENTS.map((dept) => ({
    label: dept,
    value: store.assets.filter((a) => a.department === dept).length,
  })).filter((d) => d.value > 0);

  const byStatus = [
    { label: 'In Use', value: inUse, color: '#3B82F6' },
    { label: 'Available', value: available, color: '#22C55E' },
    { label: 'Maintenance', value: underMaintenance, color: '#F59E0B' },
    { label: 'Retired', value: retired, color: '#EF4444' },
  ];

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const assignmentTrend = [6, 9, 7, 12, 10, 14];
  const monthlyAssignments = assignmentTrend.map((value, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
    return { label: monthNames[d.getMonth()], value };
  });

  const expiringSoon = store.assets
    .filter((a) => new Date(a.warrantyExpiry) >= today)
    .sort((a, b) => new Date(a.warrantyExpiry) - new Date(b.warrantyExpiry))
    .slice(0, 5)
    .map((a) => ({
      id: a.id,
      name: a.name,
      date: a.warrantyExpiry,
      assignedTo: store.employeeName(a.assignedTo),
    }));

  res.json({
    totalAssets,
    inUse,
    available,
    underMaintenance,
    retired,
    expiringWarranties,
    totalValue,
    openTickets,
    activeAssignments,
    licenseSeats,
    licenseUsed,
    byCategory,
    byDepartment,
    byStatus,
    monthlyAssignments,
    expiringSoon,
    totals: {
      employees: store.employees.length,
      vendors: store.vendors.length,
      licenses: store.licenses.length,
      assignments: store.assignments.length,
    },
  });
};

module.exports = { getStats };
