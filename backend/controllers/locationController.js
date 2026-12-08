const store = require('../db/store');

const getLocations = (req, res) => {
  res.json(
    store.locations.map((loc) => ({
      ...loc,
      assetCount: store.assets.filter((a) => a.location === loc.name).length,
    }))
  );
};

const createLocation = (req, res) => {
  const { name, type, address, isActive } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ message: 'Location name is required' });
  }
  const loc = {
    id: store.nextId(store.locations, 'LOC-', 6000),
    name: String(name).trim(),
    type: type || 'Site',
    address: address || '',
    isActive: isActive !== false,
  };
  store.locations.push(loc);
  store.addActivity('system', `Location ${loc.name} added`);
  res.status(201).json(loc);
};

const updateLocation = (req, res) => {
  const loc = store.locations.find((l) => l.id === req.params.id);
  if (!loc) return res.status(404).json({ message: 'Location not found' });
  const { name, type, address, isActive } = req.body || {};
  const previousName = loc.name;
  if (name && String(name).trim()) loc.name = String(name).trim();
  if (type) loc.type = type;
  if (address !== undefined) loc.address = address;
  if (isActive !== undefined) loc.isActive = Boolean(isActive);
  if (previousName !== loc.name) {
    store.assets.forEach((a) => {
      if (a.location === previousName) a.location = loc.name;
    });
  }
  res.json(loc);
};

const deleteLocation = (req, res) => {
  const index = store.locations.findIndex((l) => l.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Location not found' });
  const [removed] = store.locations.splice(index, 1);
  res.json({ message: 'Location removed', id: removed.id });
};

module.exports = { getLocations, createLocation, updateLocation, deleteLocation };
