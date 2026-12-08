const store = require('../db/store');

const getActivity = (req, res) => {
  res.json(store.activity.slice(0, 12));
};

const resetDemo = (req, res) => {
  store.resetAll();
  res.json({ message: 'Demo data restored to the original seed.' });
};

module.exports = { getActivity, resetDemo };
