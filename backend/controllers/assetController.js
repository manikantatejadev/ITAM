const store = require('../db/store');

const getAssets = (req, res) => {
  const { q, category, status, department } = req.query;
  let result = [...store.assets];
  if (q) {
    const s = String(q).toLowerCase();
    result = result.filter((a) =>
      [a.name, a.serial, a.brand, a.model, a.id, store.employeeName(a.assignedTo)]
        .join(' ')
        .toLowerCase()
        .includes(s)
    );
  }
  if (category && category !== 'all') result = result.filter((a) => a.category === category);
  if (status && status !== 'all') result = result.filter((a) => a.status === status);
  if (department && department !== 'all') result = result.filter((a) => a.department === department);
  res.json(result.map((a) => ({ ...a, assignedName: store.employeeName(a.assignedTo) })));
};

const getAssetById = (req, res) => {
  const asset = store.assets.find((a) => a.id === req.params.id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  const history = store.assignments.filter((x) => x.assetId === asset.id);
  const tickets = store.maintenance.filter((x) => x.assetId === asset.id);
  res.json({ ...asset, assignedName: store.employeeName(asset.assignedTo), history, tickets });
};

const createAsset = (req, res) => {
  const body = req.body || {};
  if (!body.name) return res.status(400).json({ message: 'Asset name is required' });
  const asset = {
    id: store.nextId(store.assets, 'AST-', 1000),
    name: body.name,
    category: body.category || 'Laptop',
    brand: body.brand || '—',
    model: body.model || '—',
    serial: body.serial || `SN-${Date.now().toString().slice(-6)}`,
    status: body.status || 'Available',
    condition: body.condition || 'Good',
    purchaseDate: body.purchaseDate || new Date().toISOString().slice(0, 10),
    cost: Number(body.cost || 0),
    warrantyExpiry: body.warrantyExpiry || new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10),
    assignedTo: body.assignedTo || null,
    location: body.location || 'Hyderabad HQ',
    vendor: body.vendor || 'Dell Technologies',
    department: body.department || 'IT Support',
  };
  if (asset.assignedTo && asset.status === 'Available') asset.status = 'In Use';
  store.assets.unshift(asset);
  if (asset.assignedTo) {
    store.assignments.unshift({
      id: store.nextId(store.assignments, 'ASG-', 2000),
      assetId: asset.id,
      employeeId: asset.assignedTo,
      assignedDate: new Date().toISOString().slice(0, 10),
      dueDate: null,
      status: 'Active',
      notes: 'Auto-created with asset',
    });
  }
  store.addActivity('asset', `${asset.name} added to inventory`);
  res.status(201).json(asset);
};

const updateAsset = (req, res) => {
  const asset = store.assets.find((a) => a.id === req.params.id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  const body = req.body || {};
  const previousAssigned = asset.assignedTo;
  Object.keys(body).forEach((key) => {
    if (body[key] !== undefined && key !== 'id') asset[key] = body[key];
  });
  if (body.cost !== undefined) asset.cost = Number(body.cost);
  if (body.assignedTo !== undefined) {
    const nextAssignee = asset.assignedTo || null;
    if (nextAssignee && nextAssignee !== previousAssigned) {
      asset.status = 'In Use';
      store.assignments.forEach((a) => {
        if (a.assetId === asset.id && a.status !== 'Returned') a.status = 'Returned';
      });
      store.assignments.unshift({
        id: store.nextId(store.assignments, 'ASG-', 2000),
        assetId: asset.id,
        employeeId: nextAssignee,
        assignedDate: new Date().toISOString().slice(0, 10),
        dueDate: null,
        status: 'Active',
        notes: 'Assigned from asset edit',
      });
    } else if (!nextAssignee && previousAssigned) {
      if (asset.status === 'In Use') asset.status = 'Available';
      store.assignments.forEach((a) => {
        if (a.assetId === asset.id && a.status !== 'Returned') a.status = 'Returned';
      });
    }
  }
  store.addActivity('asset', `${asset.name} details updated`);
  res.json(asset);
};

const deleteAsset = (req, res) => {
  const index = store.assets.findIndex((a) => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Asset not found' });
  const [removed] = store.assets.splice(index, 1);

  for (let i = store.assignments.length - 1; i >= 0; i -= 1) {
    if (store.assignments[i].assetId === removed.id) store.assignments.splice(i, 1);
  }
  for (let i = store.maintenance.length - 1; i >= 0; i -= 1) {
    if (store.maintenance[i].assetId === removed.id) store.maintenance.splice(i, 1);
  }

  store.addActivity('asset', `${removed.name} removed from inventory`);
  res.json({ message: 'Asset removed', id: removed.id });
};

const verifyAsset = (req, res) => {
  const asset = store.assets.find((a) => a.id === req.params.id);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  asset.verified = true;
  asset.lastVerifiedAt = new Date().toISOString().slice(0, 10);
  store.addActivity('asset', `${asset.name} (${asset.id}) verified`);
  res.json({ ...asset, assignedName: store.employeeName(asset.assignedTo) });
};

const getDataQuality = (req, res) => {
  const today = new Date();
  const serialMap = new Map();
  store.assets.forEach((a) => {
    const key = String(a.serial || '').trim().toLowerCase();
    if (!key) return;
    serialMap.set(key, (serialMap.get(key) || 0) + 1);
  });

  const enrich = (list) => list.map((a) => ({ ...a, assignedName: store.employeeName(a.assignedTo) }));

  const unassigned = enrich(store.assets.filter((a) => !a.assignedTo && a.status !== 'Retired'));
  const missingSerial = enrich(store.assets.filter((a) => !a.serial || String(a.serial).trim() === '—'));
  const unverified = enrich(store.assets.filter((a) => !a.verified));
  const duplicateSerials = enrich(
    store.assets.filter((a) => (serialMap.get(String(a.serial || '').trim().toLowerCase()) || 0) > 1)
  );
  const expiredWarranty = enrich(store.assets.filter((a) => a.warrantyExpiry && new Date(a.warrantyExpiry) < today));

  res.json({
    totalAssets: store.assets.length,
    verifiedCount: store.assets.filter((a) => a.verified).length,
    unassigned,
    missingSerial,
    unverified,
    duplicateSerials,
    expiredWarranty,
  });
};

const importAssets = (req, res) => {
  const rows = Array.isArray(req.body?.rows) ? req.body.rows : [];
  if (!rows.length) {
    return res.status(400).json({ message: 'No asset rows provided for import.' });
  }
  const created = [];
  const errors = [];
  rows.forEach((row, idx) => {
    const name = String(row.name || row.AssetName || '').trim();
    if (!name) {
      errors.push({ row: idx + 1, message: 'Missing asset name' });
      return;
    }
    const asset = {
      id: store.nextId(store.assets, 'AST-', 1000),
      name,
      category: row.category || row.Category || 'Laptop',
      brand: row.brand || row.Manufacturer || '—',
      model: row.model || row.Model || '—',
      serial: row.serial || row.SerialNumber || `SN-${Date.now().toString().slice(-6)}-${idx}`,
      status: row.status || row.Status || 'Available',
      condition: row.condition || row.Condition || 'Good',
      purchaseDate: row.purchaseDate || row.AcquisitionDate || new Date().toISOString().slice(0, 10),
      cost: Number(row.cost ?? row.PurchasePrice ?? 0),
      warrantyExpiry: row.warrantyExpiry || row.WarrantyExpiry || new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10),
      assignedTo: null,
      location: row.location || row.Location || 'Hyderabad HQ',
      vendor: row.vendor || 'Dell Technologies',
      department: row.department || row.Department || 'IT Support',
    };
    store.assets.unshift(asset);
    created.push(asset);
  });
  if (created.length) {
    store.addActivity('asset', `Bulk imported ${created.length} asset${created.length > 1 ? 's' : ''}`);
  }
  res.status(201).json({ importedCount: created.length, errors, created });
};

module.exports = {
  getAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
  verifyAsset,
  getDataQuality,
  importAssets,
};
