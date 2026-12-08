const store = require('../db/store');

const getLicenses = (req, res) => {
  res.json(store.licenses);
};

const updateLicense = (req, res) => {
  const license = store.licenses.find((l) => l.id === req.params.id);
  if (!license) return res.status(404).json({ message: 'License not found' });
  const { seats, used, renewalDate, status, annualCost, name, vendor, owner } = req.body || {};
  if (seats !== undefined) license.seats = Number(seats);
  if (used !== undefined) license.used = Number(used);
  if (renewalDate) license.renewalDate = renewalDate;
  if (status) license.status = status;
  if (annualCost !== undefined) license.annualCost = Number(annualCost);
  if (name) license.name = name;
  if (vendor) license.vendor = vendor;
  if (owner) license.owner = owner;
  res.json(license);
};

module.exports = { getLicenses, updateLicense };
