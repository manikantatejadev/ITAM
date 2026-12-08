const store = require('../db/store');

const getTickets = (req, res) => {
  res.json(store.maintenance.map((m) => ({ ...m, assetName: store.assetName(m.assetId) })));
};

const createTicket = (req, res) => {
  const { assetId, issue, priority, technician, notes } = req.body || {};
  if (!assetId || !issue) return res.status(400).json({ message: 'Asset and issue are required' });
  const ticket = {
    id: store.nextId(store.maintenance, 'MNT-', 3000),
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
  store.addActivity('maintenance', `New ticket ${ticket.id} raised for ${store.assetName(assetId)}`);
  res.status(201).json(ticket);
};

const updateTicket = (req, res) => {
  const ticket = store.maintenance.find((m) => m.id === req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  const { status, cost, notes } = req.body || {};
  if (status) ticket.status = status;
  if (cost !== undefined) ticket.cost = Number(cost);
  if (notes !== undefined) ticket.notes = notes;
  const asset = store.assets.find((a) => a.id === ticket.assetId);
  if (asset) {
    if (ticket.status === 'Resolved') {
      asset.status = asset.assignedTo ? 'In Use' : 'Available';
    } else {
      asset.status = 'Under Maintenance';
    }
  }
  store.addActivity('maintenance', `Ticket ${ticket.id} marked ${ticket.status}`);
  res.json(ticket);
};

module.exports = { getTickets, createTicket, updateTicket };
