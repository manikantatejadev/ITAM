const mongoose = require('mongoose');

// Define asset schema
const assetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  serialNumber: {
    type: String,
    required: true,
  },
  purchaseDate: {
    type: Date,
    required: true,
  },
  assignedTo: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  warrantyExpires: {
    type: Date,
    required: true,
  },
  image: {
    type: String,
    default: '/assets/placeholder.jpg',
  },
}, {
  timestamps: true,
});

// Create model
const Asset = mongoose.model('Asset', assetSchema);

module.exports = Asset;