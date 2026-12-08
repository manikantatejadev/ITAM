const store = require('../db/store');

const getEmployees = (req, res) => {
  res.json(
    store.employees.map((e) => ({
      ...e,
      initials: e.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
      assetCount: store.assets.filter((a) => a.assignedTo === e.id).length,
    }))
  );
};

const createEmployee = (req, res) => {
  const body = req.body || {};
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
  store.addActivity('employee', `${emp.name} added to directory`);
  res.status(201).json(emp);
};

module.exports = { getEmployees, createEmployee };
