const store = require('../db/store');

const getVendors = (req, res) => {
  res.json(store.vendors);
};

module.exports = { getVendors };
