const store = require('../db/store');

const getAssignments = (req, res) => {
  res.json(
    store.assignments.map((a) => ({
      ...a,
      assetName: store.assetName(a.assetId),
      assetTag: a.assetId,
      employeeName: store.employeeName(a.employeeId),
    }))
  );
};

const createAssignment = (req, res) => {
  const { assetId, employeeId, dueDate, notes } = req.body || {};
  if (!assetId || !employeeId) return res.status(400).json({ message: 'Asset and employee are required' });
  const asset = store.assets.find((a) => a.id === assetId);
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  const assignment = {
    id: store.nextId(store.assignments, 'ASG-', 2000),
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
  store.addActivity('assignment', `${asset.name} assigned to ${store.employeeName(employeeId)}`);
  res.status(201).json(assignment);
};

const returnAssignment = (req, res) => {
  const assignment = store.assignments.find((a) => a.id === req.params.id);
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  assignment.status = 'Returned';
  const asset = store.assets.find((a) => a.id === assignment.assetId);
  if (asset) {
    asset.assignedTo = null;
    asset.status = 'Available';
  }
  store.addActivity('assignment', `${asset ? asset.name : 'Asset'} returned by ${store.employeeName(assignment.employeeId)}`);
  res.json(assignment);
};

const acknowledgeAssignment = (req, res) => {
  const assignment = store.assignments.find((a) => a.id === req.params.id);
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  assignment.acknowledged = true;
  assignment.acknowledgedAt = new Date().toISOString().slice(0, 10);
  store.addActivity('assignment', `${store.employeeName(assignment.employeeId)} acknowledged ${store.assetName(assignment.assetId)}`);
  res.json(assignment);
};

module.exports = { getAssignments, createAssignment, returnAssignment, acknowledgeAssignment };
