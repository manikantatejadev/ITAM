import crypto from 'crypto';

const rel = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

const CATEGORIES = ['Laptop', 'Desktop', 'Monitor', 'Printer', 'Server', 'Network', 'Mobile', 'Peripheral'];
const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'Operations', 'Finance', 'HR', 'IT Support', 'Sales'];

const DEMO_ADMIN = {
  email: 'admin@progience.com',
  password: 'progience123',
  name: 'Teja Geddada',
  role: 'IT Administrator',
  department: 'IT Support',
  initials: 'TG',
};
const DEMO_EMPLOYEE_PASSWORD = 'user123';

function createInitialState() {
  const employees = [
    { id: 'EMP-001', name: 'John Doe', email: 'john.doe@progience.com', department: 'Engineering', role: 'Senior Engineer', location: 'Hyderabad HQ', status: 'Active', joined: '2021-04-12' },
    { id: 'EMP-002', name: 'Jane Smith', email: 'jane.smith@progience.com', department: 'Design', role: 'Lead Designer', location: 'Bengaluru Office', status: 'Active', joined: '2020-09-01' },
    { id: 'EMP-003', name: 'Alice Johnson', email: 'alice.johnson@progience.com', department: 'Product', role: 'Product Manager', location: 'Hyderabad HQ', status: 'Active', joined: '2022-01-17' },
    { id: 'EMP-004', name: 'Bob Wilson', email: 'bob.wilson@progience.com', department: 'Engineering', role: 'DevOps Engineer', location: 'Remote', status: 'Active', joined: '2021-11-08' },
    { id: 'EMP-005', name: 'Priya Nair', email: 'priya.nair@progience.com', department: 'Finance', role: 'Finance Analyst', location: 'Chennai Office', status: 'Active', joined: '2019-06-24' },
    { id: 'EMP-006', name: 'Rahul Verma', email: 'rahul.verma@progience.com', department: 'IT Support', role: 'IT Administrator', location: 'Hyderabad HQ', status: 'Active', joined: '2020-02-10' },
    { id: 'EMP-007', name: 'Sneha Reddy', email: 'sneha.reddy@progience.com', department: 'HR', role: 'HR Business Partner', location: 'Pune Office', status: 'Active', joined: '2022-07-19' },
    { id: 'EMP-008', name: 'Michael Chen', email: 'michael.chen@progience.com', department: 'Sales', role: 'Account Executive', location: 'Bengaluru Office', status: 'On Leave', joined: '2023-03-06' },
    { id: 'EMP-009', name: 'Fatima Khan', email: 'fatima.khan@progience.com', department: 'Operations', role: 'Operations Manager', location: 'Hyderabad HQ', status: 'Active', joined: '2018-10-30' },
    { id: 'EMP-010', name: 'Arjun Patel', email: 'arjun.patel@progience.com', department: 'Engineering', role: 'QA Engineer', location: 'Remote', status: 'Active', joined: '2023-05-15' },
  ];

  const assets = [
    { id: 'AST-1001', name: 'Dell Latitude 5420', category: 'Laptop', brand: 'Dell', model: 'Latitude 5420', serial: 'DNL-5420-001', status: 'In Use', condition: 'Good', purchaseDate: '2024-03-15', cost: 78500, warrantyExpiry: rel(450), assignedTo: 'EMP-001', location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'Engineering' },
    { id: 'AST-1002', name: 'iMac 27-inch', category: 'Desktop', brand: 'Apple', model: 'iMac 27 2023', serial: 'IMK-27-005', status: 'In Use', condition: 'Excellent', purchaseDate: '2023-11-20', cost: 189000, warrantyExpiry: rel(210), assignedTo: 'EMP-002', location: 'Bengaluru Office', vendor: 'Apple India', department: 'Design' },
    { id: 'AST-1003', name: 'HP LaserJet Pro M404', category: 'Printer', brand: 'HP', model: 'M404dn', serial: 'LPJ-M404-112', status: 'Under Maintenance', condition: 'Fair', purchaseDate: '2022-01-10', cost: 32000, warrantyExpiry: rel(-120), assignedTo: null, location: 'Hyderabad HQ', vendor: 'HP Enterprise', department: 'Operations' },
    { id: 'AST-1004', name: 'MacBook Pro 16-inch', category: 'Laptop', brand: 'Apple', model: 'MacBook Pro M3', serial: 'MBP-16-088', status: 'In Use', condition: 'Excellent', purchaseDate: '2024-06-05', cost: 249000, warrantyExpiry: rel(520), assignedTo: 'EMP-003', location: 'Hyderabad HQ', vendor: 'Apple India', department: 'Product' },
    { id: 'AST-1005', name: 'ThinkStation P620', category: 'Desktop', brand: 'Lenovo', model: 'ThinkStation P620', serial: 'TS620-019', status: 'In Use', condition: 'Good', purchaseDate: '2023-08-22', cost: 315000, warrantyExpiry: rel(120), assignedTo: 'EMP-004', location: 'Remote', vendor: 'Lenovo', department: 'Engineering' },
    { id: 'AST-1006', name: 'Dell UltraSharp 27"', category: 'Monitor', brand: 'Dell', model: 'U2723QE', serial: 'DS-27-3301', status: 'In Use', condition: 'Good', purchaseDate: '2024-02-14', cost: 42000, warrantyExpiry: rel(700), assignedTo: 'EMP-001', location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'Engineering' },
    { id: 'AST-1007', name: 'Cisco Catalyst 9200', category: 'Network', brand: 'Cisco', model: 'C9200-24P', serial: 'CS-9200-771', status: 'In Use', condition: 'Good', purchaseDate: '2022-05-30', cost: 275000, warrantyExpiry: rel(-35), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Cisco Systems', department: 'IT Support' },
    { id: 'AST-1008', name: 'PowerEdge R750', category: 'Server', brand: 'Dell', model: 'R750', serial: 'PE-R750-442', status: 'In Use', condition: 'Good', purchaseDate: '2022-03-18', cost: 890000, warrantyExpiry: rel(74), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'IT Support' },
    { id: 'AST-1009', name: 'iPhone 15 Pro', category: 'Mobile', brand: 'Apple', model: 'iPhone 15 Pro', serial: 'IP15-9932', status: 'In Use', condition: 'Excellent', purchaseDate: '2024-01-08', cost: 129900, warrantyExpiry: rel(45), assignedTo: 'EMP-008', location: 'Bengaluru Office', vendor: 'Apple India', department: 'Sales' },
    { id: 'AST-1010', name: 'Logitech MX Master 3S', category: 'Peripheral', brand: 'Logitech', model: 'MX Master 3S', serial: 'LG-MX3S-221', status: 'Available', condition: 'Excellent', purchaseDate: '2024-07-21', cost: 9500, warrantyExpiry: rel(300), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Logitech', department: 'IT Support' },
    { id: 'AST-1011', name: 'Dell Latitude 7440', category: 'Laptop', brand: 'Dell', model: 'Latitude 7440', serial: 'DNL-7440-012', status: 'Available', condition: 'Excellent', purchaseDate: '2024-09-02', cost: 102000, warrantyExpiry: rel(800), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'IT Support' },
    { id: 'AST-1012', name: 'HP EliteBook 840', category: 'Laptop', brand: 'HP', model: 'EliteBook 840 G9', serial: 'HPE-840-556', status: 'Retired', condition: 'Poor', purchaseDate: '2020-04-11', cost: 68000, warrantyExpiry: rel(-400), assignedTo: null, location: 'Pune Office', vendor: 'HP Enterprise', department: 'Operations' },
    { id: 'AST-1013', name: 'Samsung Odyssey G5', category: 'Monitor', brand: 'Samsung', model: 'Odyssey G5', serial: 'SS-G5-881', status: 'In Use', condition: 'Good', purchaseDate: '2023-10-09', cost: 38000, warrantyExpiry: rel(240), assignedTo: 'EMP-010', location: 'Remote', vendor: 'Dell Technologies', department: 'Engineering' },
    { id: 'AST-1014', name: 'MacBook Air M2', category: 'Laptop', brand: 'Apple', model: 'MacBook Air M2', serial: 'MBA-M2-771', status: 'In Use', condition: 'Excellent', purchaseDate: '2023-12-01', cost: 114900, warrantyExpiry: rel(18), assignedTo: 'EMP-005', location: 'Chennai Office', vendor: 'Apple India', department: 'Finance' },
    { id: 'AST-1015', name: 'Dell OptiPlex 7010', category: 'Desktop', brand: 'Dell', model: 'OptiPlex 7010', serial: 'DO-7010-908', status: 'In Use', condition: 'Good', purchaseDate: '2022-09-27', cost: 59000, warrantyExpiry: rel(60), assignedTo: 'EMP-006', location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'IT Support' },
    { id: 'AST-1016', name: 'Jabra Evolve2 65', category: 'Peripheral', brand: 'Jabra', model: 'Evolve2 65', serial: 'JB-E65-330', status: 'Available', condition: 'Good', purchaseDate: '2024-04-18', cost: 18500, warrantyExpiry: rel(180), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Logitech', department: 'IT Support' },
    { id: 'AST-1017', name: 'Cisco Meraki MR46', category: 'Network', brand: 'Cisco', model: 'MR46', serial: 'CM-MR46-552', status: 'Available', condition: 'Good', purchaseDate: '2023-06-12', cost: 78000, warrantyExpiry: rel(365), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Cisco Systems', department: 'IT Support' },
    { id: 'AST-1018', name: 'Dell Latitude 5430', category: 'Laptop', brand: 'Dell', model: 'Latitude 5430', serial: 'DNL-5430-018', status: 'In Use', condition: 'Good', purchaseDate: '2023-02-20', cost: 74000, warrantyExpiry: rel(88), assignedTo: 'EMP-007', location: 'Pune Office', vendor: 'Dell Technologies', department: 'HR' },
    { id: 'AST-1019', name: 'HP ZBook Fury 16', category: 'Laptop', brand: 'HP', model: 'ZBook Fury G9', serial: 'HPZ-16-204', status: 'In Use', condition: 'Good', purchaseDate: '2024-05-11', cost: 210000, warrantyExpiry: rel(600), assignedTo: 'EMP-009', location: 'Hyderabad HQ', vendor: 'HP Enterprise', department: 'Operations' },
    { id: 'AST-1020', name: 'Dell P2422H Monitor', category: 'Monitor', brand: 'Dell', model: 'P2422H', serial: 'DP-2422-610', status: 'Available', condition: 'Good', purchaseDate: '2024-08-30', cost: 21500, warrantyExpiry: rel(900), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'IT Support' },
    { id: 'AST-1021', name: 'iPad Pro 11"', category: 'Mobile', brand: 'Apple', model: 'iPad Pro 11 M2', serial: 'IPD-11-441', status: 'In Use', condition: 'Excellent', purchaseDate: '2024-03-25', cost: 81900, warrantyExpiry: rel(150), assignedTo: 'EMP-002', location: 'Bengaluru Office', vendor: 'Apple India', department: 'Design' },
    { id: 'AST-1022', name: 'Dell PowerEdge T350', category: 'Server', brand: 'Dell', model: 'T350', serial: 'PE-T350-907', status: 'Available', condition: 'Good', purchaseDate: '2023-07-04', cost: 420000, warrantyExpiry: rel(420), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Dell Technologies', department: 'IT Support' },
    { id: 'AST-1023', name: 'Logitech K380 Keyboard', category: 'Peripheral', brand: 'Logitech', model: 'K380', serial: 'LG-K380-118', status: 'Available', condition: 'Excellent', purchaseDate: '2024-10-02', cost: 3200, warrantyExpiry: rel(29), assignedTo: null, location: 'Hyderabad HQ', vendor: 'Logitech', department: 'IT Support' },
    { id: 'AST-1024', name: 'Mac Studio M2 Max', category: 'Desktop', brand: 'Apple', model: 'Mac Studio M2 Max', serial: 'MS-M2-331', status: 'In Use', condition: 'Excellent', purchaseDate: '2024-04-19', cost: 289000, warrantyExpiry: rel(540), assignedTo: 'EMP-003', location: 'Hyderabad HQ', vendor: 'Apple India', department: 'Product' },
  ];

  const assignments = [
    { id: 'ASG-2001', assetId: 'AST-1001', employeeId: 'EMP-001', assignedDate: '2024-04-02', dueDate: null, status: 'Active', notes: 'Primary work laptop' },
    { id: 'ASG-2002', assetId: 'AST-1002', employeeId: 'EMP-002', assignedDate: '2023-12-01', dueDate: null, status: 'Active', notes: 'Design workstation' },
    { id: 'ASG-2003', assetId: 'AST-1004', employeeId: 'EMP-003', assignedDate: '2024-06-15', dueDate: null, status: 'Active', notes: 'Product management' },
    { id: 'ASG-2004', assetId: 'AST-1005', employeeId: 'EMP-004', assignedDate: '2023-09-01', dueDate: null, status: 'Active', notes: 'Build workstation' },
    { id: 'ASG-2005', assetId: 'AST-1009', employeeId: 'EMP-008', assignedDate: '2024-01-20', dueDate: rel(-10), status: 'Overdue', notes: 'Sales device' },
    { id: 'ASG-2006', assetId: 'AST-1012', employeeId: 'EMP-005', assignedDate: '2021-05-10', dueDate: '2023-05-10', status: 'Returned', notes: 'Retired device' },
    { id: 'ASG-2007', assetId: 'AST-1014', employeeId: 'EMP-005', assignedDate: '2023-12-10', dueDate: null, status: 'Active', notes: 'Finance laptop' },
    { id: 'ASG-2008', assetId: 'AST-1015', employeeId: 'EMP-006', assignedDate: '2022-10-05', dueDate: null, status: 'Active', notes: 'IT admin desktop' },
    { id: 'ASG-2009', assetId: 'AST-1018', employeeId: 'EMP-007', assignedDate: '2023-03-01', dueDate: null, status: 'Active', notes: 'HR laptop' },
    { id: 'ASG-2010', assetId: 'AST-1019', employeeId: 'EMP-009', assignedDate: '2024-05-20', dueDate: null, status: 'Active', notes: 'Operations laptop' },
  ];

  const maintenance = [
    { id: 'MNT-3001', assetId: 'AST-1003', issue: 'Paper jam and roller wear', priority: 'Medium', status: 'In Progress', technician: 'Rahul Verma', reportedDate: rel(-12), cost: 4500, notes: 'Parts ordered from vendor' },
    { id: 'MNT-3002', assetId: 'AST-1008', issue: 'RAID controller warning', priority: 'High', status: 'Open', technician: 'Bob Wilson', reportedDate: rel(-6), cost: 0, notes: 'Awaiting replacement controller' },
    { id: 'MNT-3003', assetId: 'AST-1007', issue: 'Port 12 not responding', priority: 'Low', status: 'Resolved', technician: 'Rahul Verma', reportedDate: rel(-40), cost: 1200, notes: 'Port re-seated' },
    { id: 'MNT-3004', assetId: 'AST-1012', issue: 'Battery swelling — decommission', priority: 'High', status: 'Resolved', technician: 'Rahul Verma', reportedDate: rel(-90), cost: 0, notes: 'Marked retired' },
    { id: 'MNT-3005', assetId: 'AST-1001', issue: 'Fan noise under load', priority: 'Low', status: 'Open', technician: 'Arjun Patel', reportedDate: rel(-3), cost: 0, notes: 'Monitor for a week' },
  ];

  const licenses = [
    { id: 'LIC-4001', name: 'Microsoft 365 Business', vendor: 'Microsoft', seats: 120, used: 96, renewalDate: rel(28), annualCost: 1450000, status: 'Active', owner: 'IT Support' },
    { id: 'LIC-4002', name: 'Adobe Creative Cloud', vendor: 'Adobe', seats: 25, used: 22, renewalDate: rel(74), annualCost: 680000, status: 'Active', owner: 'Design' },
    { id: 'LIC-4003', name: 'Jira Software', vendor: 'Atlassian', seats: 80, used: 64, renewalDate: rel(21), annualCost: 480000, status: 'Expiring Soon', owner: 'Engineering' },
    { id: 'LIC-4004', name: 'Slack Business+', vendor: 'Salesforce', seats: 150, used: 132, renewalDate: rel(168), annualCost: 390000, status: 'Active', owner: 'IT Support' },
    { id: 'LIC-4005', name: 'GitHub Enterprise', vendor: 'GitHub', seats: 60, used: 58, renewalDate: rel(45), annualCost: 720000, status: 'Active', owner: 'Engineering' },
    { id: 'LIC-4006', name: 'Figma Organization', vendor: 'Figma', seats: 30, used: 18, renewalDate: rel(120), annualCost: 210000, status: 'Active', owner: 'Design' },
  ];

  const vendors = [
    { id: 'VEN-5001', name: 'Dell Technologies', category: 'Hardware', contact: 'Suresh Kumar', email: 'suresh.k@dell.com', phone: '+91 98450 11223', rating: 4.6, assets: 9, status: 'Preferred' },
    { id: 'VEN-5002', name: 'Apple India', category: 'Hardware', contact: 'Meera Iyer', email: 'meera.i@apple.com', phone: '+91 98860 44556', rating: 4.8, assets: 6, status: 'Preferred' },
    { id: 'VEN-5003', name: 'HP Enterprise', category: 'Hardware', contact: 'Vikram Rao', email: 'vikram.r@hpe.com', phone: '+91 90000 77889', rating: 4.1, assets: 3, status: 'Active' },
    { id: 'VEN-5004', name: 'Lenovo', category: 'Hardware', contact: 'Anita Desai', email: 'anita.d@lenovo.com', phone: '+91 91000 22334', rating: 4.3, assets: 1, status: 'Active' },
    { id: 'VEN-5005', name: 'Cisco Systems', category: 'Networking', contact: 'Karthik Menon', email: 'karthik.m@cisco.com', phone: '+91 99000 55667', rating: 4.5, assets: 2, status: 'Preferred' },
    { id: 'VEN-5006', name: 'Logitech', category: 'Peripherals', contact: 'Deepa Shah', email: 'deepa.s@logitech.com', phone: '+91 92000 88990', rating: 4.0, assets: 3, status: 'Active' },
  ];

  const locations = [
    { id: 'LOC-6001', name: 'Hyderabad HQ', type: 'Site', address: 'HITEC City, Madhapur, Hyderabad', isActive: true },
    { id: 'LOC-6002', name: 'Bengaluru Office', type: 'Site', address: 'Outer Ring Road, Bellandur, Bengaluru', isActive: true },
    { id: 'LOC-6003', name: 'Chennai Office', type: 'Building', address: 'Tidel Park, Taramani, Chennai', isActive: true },
    { id: 'LOC-6004', name: 'Pune Office', type: 'Building', address: 'Hinjewadi Phase 2, Pune', isActive: true },
    { id: 'LOC-6005', name: 'Remote', type: 'Other', address: 'Distributed / Work From Home', isActive: true },
  ];

  const activity = [
    { id: 1, type: 'assignment', message: 'Dell Latitude 5420 assigned to John Doe', time: '2 hours ago' },
    { id: 2, type: 'maintenance', message: 'Maintenance ticket MNT-3002 escalated to High', time: '5 hours ago' },
    { id: 3, type: 'license', message: 'Jira Software license flagged Expiring Soon', time: 'Yesterday' },
    { id: 4, type: 'asset', message: 'Mac Studio M2 Max added to inventory', time: 'Yesterday' },
    { id: 5, type: 'assignment', message: 'HP EliteBook 840 marked as Returned', time: '2 days ago' },
    { id: 6, type: 'maintenance', message: 'Cisco Catalyst 9200 port issue resolved', time: '3 days ago' },
  ];

  return { employees, assets, assignments, maintenance, licenses, vendors, locations, activity };
}

const g = globalThis;
if (!g.__PROG_ITAM_STORE__) {
  g.__PROG_ITAM_STORE__ = createInitialState();
}

const getStore = () => g.__PROG_ITAM_STORE__;
const employeeName = (store, id) => store.employees.find((e) => e.id === id)?.name || 'Unassigned';
const assetName = (store, id) => store.assets.find((a) => a.id === id)?.name || 'Unknown asset';
const nextId = (list, prefix, start) => {
  const max = list.reduce((acc, item) => {
    const num = parseInt(String(item.id).replace(prefix, ''), 10);
    return Number.isFinite(num) ? Math.max(acc, num) : acc;
  }, start);
  return `${prefix}${max + 1}`;
};
const addActivity = (store, type, message) => {
  store.activity.unshift({ id: Date.now(), type, message, time: 'Just now' });
  if (store.activity.length > 40) store.activity.pop();
};

export default function handler(req, res) {
  const store = getStore();
  const segments = Array.isArray(req.query.path) ? req.query.path : [];
  const [resource, id, action] = segments;
  const method = req.method;
  const body = req.body || {};

  // Auth
  if (resource === 'auth' && id === 'login' && method === 'POST') {
    const { email, password } = body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    const norm = String(email).trim().toLowerCase();
    if (norm === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      return res.json({
        token: crypto.randomBytes(24).toString('hex'),
        user: { ...DEMO_ADMIN, isAdmin: true },
      });
    }
    const emp = store.employees.find((e) => e.email.toLowerCase() === norm);
    if (emp && password === DEMO_EMPLOYEE_PASSWORD) {
      const initials = emp.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
      return res.json({
        token: crypto.randomBytes(24).toString('hex'),
        user: {
          employeeId: emp.id,
          name: emp.name,
          email: emp.email,
          role: emp.role,
          department: emp.department,
          location: emp.location,
          initials,
          isAdmin: false,
        },
      });
    }
    return res.status(401).json({ message: 'Invalid credentials. Use the Admin or User demo login details shown on the page.' });
  }

  if (resource === 'auth' && id === 'demo' && method === 'GET') {
    return res.json({
      admin: { email: DEMO_ADMIN.email, password: DEMO_ADMIN.password },
      user: { email: 'john.doe@progience.com', password: DEMO_EMPLOYEE_PASSWORD },
    });
  }

  // Stats
  if (resource === 'stats' && method === 'GET') {
    const today = new Date();
    const in90 = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    const inUse = store.assets.filter((a) => a.status === 'In Use').length;
    const available = store.assets.filter((a) => a.status === 'Available').length;
    const underMaintenance = store.assets.filter((a) => a.status === 'Under Maintenance').length;
    const retired = store.assets.filter((a) => a.status === 'Retired').length;
    const expiringWarranties = store.assets.filter((a) => {
      const d = new Date(a.warrantyExpiry);
      return d >= today && d <= in90;
    }).length;
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyAssignments = [6, 9, 7, 12, 10, 14].map((value, i) => {
      const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
      return { label: monthNames[d.getMonth()], value };
    });
    const expiringSoon = store.assets
      .filter((a) => new Date(a.warrantyExpiry) >= today)
      .sort((a, b) => new Date(a.warrantyExpiry) - new Date(b.warrantyExpiry))
      .slice(0, 5)
      .map((a) => ({ id: a.id, name: a.name, date: a.warrantyExpiry, assignedTo: employeeName(store, a.assignedTo) }));

    return res.json({
      totalAssets: store.assets.length,
      inUse,
      available,
      underMaintenance,
      retired,
      expiringWarranties,
      totalValue: store.assets.reduce((s, a) => s + Number(a.cost || 0), 0),
      openTickets: store.maintenance.filter((m) => m.status !== 'Resolved').length,
      activeAssignments: store.assignments.filter((a) => a.status === 'Active').length,
      licenseSeats: store.licenses.reduce((s, l) => s + l.seats, 0),
      licenseUsed: store.licenses.reduce((s, l) => s + l.used, 0),
      byCategory: CATEGORIES.map((c) => ({ label: c, value: store.assets.filter((a) => a.category === c).length })),
      byDepartment: DEPARTMENTS.map((d) => ({ label: d, value: store.assets.filter((a) => a.department === d).length })).filter((d) => d.value > 0),
      byStatus: [
        { label: 'In Use', value: inUse, color: '#3B82F6' },
        { label: 'Available', value: available, color: '#22C55E' },
        { label: 'Maintenance', value: underMaintenance, color: '#F59E0B' },
        { label: 'Retired', value: retired, color: '#EF4444' },
      ],
      monthlyAssignments,
      expiringSoon,
      totals: { employees: store.employees.length, vendors: store.vendors.length, licenses: store.licenses.length, assignments: store.assignments.length },
    });
  }

  // Assets
  if (resource === 'assets') {
    if (!id && method === 'GET') {
      const { q, category, status, department } = req.query;
      let result = [...store.assets];
      if (q) {
        const s = String(q).toLowerCase();
        result = result.filter((a) => [a.name, a.serial, a.brand, a.model, a.id, employeeName(store, a.assignedTo)].join(' ').toLowerCase().includes(s));
      }
      if (category && category !== 'all') result = result.filter((a) => a.category === category);
      if (status && status !== 'all') result = result.filter((a) => a.status === status);
      if (department && department !== 'all') result = result.filter((a) => a.department === department);
      return res.json(result.map((a) => ({ ...a, assignedName: employeeName(store, a.assignedTo) })));
    }
    if (id === 'import' && method === 'POST') {
      const rows = Array.isArray(body.rows) ? body.rows : [];
      if (!rows.length) return res.status(400).json({ message: 'No asset rows provided for import.' });
      const created = [];
      rows.forEach((row, idx) => {
        const name = String(row.name || row.AssetName || '').trim();
        if (!name) return;
        const asset = {
          id: nextId(store.assets, 'AST-', 1000),
          name,
          category: row.category || row.Category || 'Laptop',
          brand: row.brand || row.Manufacturer || '—',
          model: row.model || row.Model || '—',
          serial: row.serial || row.SerialNumber || `SN-${Date.now().toString().slice(-6)}-${idx}`,
          status: row.status || row.Status || 'Available',
          condition: row.condition || row.Condition || 'Good',
          purchaseDate: row.purchaseDate || row.AcquisitionDate || new Date().toISOString().slice(0, 10),
          cost: Number(row.cost ?? row.PurchasePrice ?? 0),
          warrantyExpiry: row.warrantyExpiry || row.WarrantyExpiry || rel(365),
          assignedTo: null,
          location: row.location || row.Location || 'Hyderabad HQ',
          vendor: row.vendor || 'Dell Technologies',
          department: row.department || row.Department || 'IT Support',
        };
        store.assets.unshift(asset);
        created.push(asset);
      });
      if (created.length) addActivity(store, 'asset', `Bulk imported ${created.length} asset(s)`);
      return res.status(201).json({ importedCount: created.length, created });
    }
    if (!id && method === 'POST') {
      if (!body.name) return res.status(400).json({ message: 'Asset name is required' });
      const asset = {
        id: nextId(store.assets, 'AST-', 1000),
        name: body.name,
        category: body.category || 'Laptop',
        brand: body.brand || '—',
        model: body.model || '—',
        serial: body.serial || `SN-${Date.now().toString().slice(-6)}`,
        status: body.status || 'Available',
        condition: body.condition || 'Good',
        purchaseDate: body.purchaseDate || new Date().toISOString().slice(0, 10),
        cost: Number(body.cost || 0),
        warrantyExpiry: body.warrantyExpiry || rel(365),
        assignedTo: body.assignedTo || null,
        location: body.location || 'Hyderabad HQ',
        vendor: body.vendor || 'Dell Technologies',
        department: body.department || 'IT Support',
      };
      if (asset.assignedTo && asset.status === 'Available') asset.status = 'In Use';
      store.assets.unshift(asset);
      addActivity(store, 'asset', `${asset.name} added to inventory`);
      return res.status(201).json(asset);
    }
    const asset = store.assets.find((a) => a.id === id);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    if (action === 'verify' && method === 'POST') {
      asset.verified = true;
      asset.lastVerifiedAt = new Date().toISOString().slice(0, 10);
      addActivity(store, 'asset', `${asset.name} (${asset.id}) verified`);
      return res.json({ ...asset, assignedName: employeeName(store, asset.assignedTo) });
    }
    if (method === 'GET') {
      return res.json({
        ...asset,
        assignedName: employeeName(store, asset.assignedTo),
        history: store.assignments.filter((x) => x.assetId === asset.id),
        tickets: store.maintenance.filter((x) => x.assetId === asset.id),
      });
    }
    if (method === 'PUT') {
      Object.keys(body).forEach((k) => { if (body[k] !== undefined && k !== 'id') asset[k] = body[k]; });
      if (body.cost !== undefined) asset.cost = Number(body.cost);
      addActivity(store, 'asset', `${asset.name} details updated`);
      return res.json(asset);
    }
    if (method === 'DELETE') {
      const idx = store.assets.findIndex((a) => a.id === id);
      store.assets.splice(idx, 1);
      addActivity(store, 'asset', `${asset.name} removed from inventory`);
      return res.json({ message: 'Asset removed', id });
    }
  }

  // Employees
  if (resource === 'employees') {
    if (method === 'GET') {
      return res.json(store.employees.map((e) => ({
        ...e,
        initials: e.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
        assetCount: store.assets.filter((a) => a.assignedTo === e.id).length,
      })));
    }
    if (method === 'POST') {
      if (!body.name || !body.email) return res.status(400).json({ message: 'Name and email are required' });
      const emp = {
        id: `EMP-${String(store.employees.length + 1).padStart(3, '0')}`,
        name: body.name,
        email: body.email,
        department: body.department || 'Engineering',
        role: body.role || 'Team Member',
        location: body.location || 'Hyderabad HQ',
        status: 'Active',
        joined: new Date().toISOString().slice(0, 10),
      };
      store.employees.push(emp);
      addActivity(store, 'employee', `${emp.name} added to directory`);
      return res.status(201).json(emp);
    }
  }

  // Assignments
  if (resource === 'assignments') {
    if (!id && method === 'GET') {
      return res.json(store.assignments.map((a) => ({
        ...a,
        assetName: assetName(store, a.assetId),
        assetTag: a.assetId,
        employeeName: employeeName(store, a.employeeId),
      })));
    }
    if (!id && method === 'POST') {
      const { assetId, employeeId, dueDate, notes } = body;
      if (!assetId || !employeeId) return res.status(400).json({ message: 'Asset and employee are required' });
      const asset = store.assets.find((a) => a.id === assetId);
      if (!asset) return res.status(404).json({ message: 'Asset not found' });
      const assignment = {
        id: nextId(store.assignments, 'ASG-', 2000),
        assetId,
        employeeId,
        assignedDate: new Date().toISOString().slice(0, 10),
        dueDate: dueDate || null,
        status: 'Active',
        notes: notes || '',
      };
      store.assignments.unshift(assignment);
      asset.assignedTo = employeeId;
      asset.status = 'In Use';
      addActivity(store, 'assignment', `${asset.name} assigned to ${employeeName(store, employeeId)}`);
      return res.status(201).json(assignment);
    }
    const asg = store.assignments.find((a) => a.id === id);
    if (!asg) return res.status(404).json({ message: 'Assignment not found' });
    if (action === 'return' && method === 'PUT') {
      asg.status = 'Returned';
      const asset = store.assets.find((a) => a.id === asg.assetId);
      if (asset) { asset.assignedTo = null; asset.status = 'Available'; }
      addActivity(store, 'assignment', `${asset ? asset.name : 'Asset'} returned by ${employeeName(store, asg.employeeId)}`);
      return res.json(asg);
    }
    if (action === 'acknowledge' && method === 'PUT') {
      asg.acknowledged = true;
      asg.acknowledgedAt = new Date().toISOString().slice(0, 10);
      addActivity(store, 'assignment', `${employeeName(store, asg.employeeId)} acknowledged ${assetName(store, asg.assetId)}`);
      return res.json(asg);
    }
  }

  // Maintenance
  if (resource === 'maintenance') {
    if (!id && method === 'GET') {
      return res.json(store.maintenance.map((m) => ({ ...m, assetName: assetName(store, m.assetId) })));
    }
    if (!id && method === 'POST') {
      const { assetId, issue, priority, technician, notes } = body;
      if (!assetId || !issue) return res.status(400).json({ message: 'Asset and issue are required' });
      const ticket = {
        id: nextId(store.maintenance, 'MNT-', 3000),
        assetId,
        issue,
        priority: priority || 'Medium',
        status: 'Open',
        technician: technician || 'Rahul Verma',
        reportedDate: new Date().toISOString().slice(0, 10),
        cost: 0,
        notes: notes || '',
      };
      store.maintenance.unshift(ticket);
      const asset = store.assets.find((a) => a.id === assetId);
      if (asset) asset.status = 'Under Maintenance';
      addActivity(store, 'maintenance', `New ticket ${ticket.id} raised for ${assetName(store, assetId)}`);
      return res.status(201).json(ticket);
    }
    const ticket = store.maintenance.find((m) => m.id === id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    if (method === 'PUT') {
      if (body.status) ticket.status = body.status;
      if (body.cost !== undefined) ticket.cost = Number(body.cost);
      if (body.notes !== undefined) ticket.notes = body.notes;
      const asset = store.assets.find((a) => a.id === ticket.assetId);
      if (asset) asset.status = ticket.status === 'Resolved' ? (asset.assignedTo ? 'In Use' : 'Available') : 'Under Maintenance';
      addActivity(store, 'maintenance', `Ticket ${ticket.id} marked ${ticket.status}`);
      return res.json(ticket);
    }
  }

  // Licenses
  if (resource === 'licenses') {
    if (!id && method === 'GET') return res.json(store.licenses);
    const lic = store.licenses.find((l) => l.id === id);
    if (!lic) return res.status(404).json({ message: 'License not found' });
    if (method === 'PUT') {
      Object.assign(lic, body);
      return res.json(lic);
    }
  }

  // Vendors
  if (resource === 'vendors' && method === 'GET') return res.json(store.vendors);

  // Locations
  if (resource === 'locations') {
    if (!id && method === 'GET') {
      return res.json(store.locations.map((l) => ({ ...l, assetCount: store.assets.filter((a) => a.location === l.name).length })));
    }
    if (!id && method === 'POST') {
      if (!body.name) return res.status(400).json({ message: 'Location name is required' });
      const loc = { id: nextId(store.locations, 'LOC-', 6000), name: body.name.trim(), type: body.type || 'Site', address: body.address || '', isActive: body.isActive !== false };
      store.locations.push(loc);
      return res.status(201).json(loc);
    }
    const loc = store.locations.find((l) => l.id === id);
    if (!loc) return res.status(404).json({ message: 'Location not found' });
    if (method === 'PUT') {
      Object.assign(loc, body);
      return res.json(loc);
    }
    if (method === 'DELETE') {
      store.locations.splice(store.locations.findIndex((l) => l.id === id), 1);
      return res.json({ message: 'Location removed', id });
    }
  }

  // Data Quality
  if (resource === 'data-quality' && method === 'GET') {
    const today = new Date();
    const serialMap = new Map();
    store.assets.forEach((a) => {
      const k = String(a.serial || '').trim().toLowerCase();
      if (k) serialMap.set(k, (serialMap.get(k) || 0) + 1);
    });
    const enrich = (list) => list.map((a) => ({ ...a, assignedName: employeeName(store, a.assignedTo) }));
    return res.json({
      totalAssets: store.assets.length,
      verifiedCount: store.assets.filter((a) => a.verified).length,
      unassigned: enrich(store.assets.filter((a) => !a.assignedTo && a.status !== 'Retired')),
      missingSerial: enrich(store.assets.filter((a) => !a.serial || String(a.serial).trim() === '—')),
      unverified: enrich(store.assets.filter((a) => !a.verified)),
      duplicateSerials: enrich(store.assets.filter((a) => (serialMap.get(String(a.serial || '').trim().toLowerCase()) || 0) > 1)),
      expiredWarranty: enrich(store.assets.filter((a) => a.warrantyExpiry && new Date(a.warrantyExpiry) < today)),
    });
  }

  if (resource === 'activity' && method === 'GET') return res.json(store.activity.slice(0, 12));

  if (resource === 'reset' && method === 'POST') {
    g.__PROG_ITAM_STORE__ = createInitialState();
    return res.json({ message: 'Demo data restored to the original seed.' });
  }

  return res.status(404).json({ message: 'Endpoint not found' });
}
