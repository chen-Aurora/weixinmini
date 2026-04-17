const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  barcode: String,
  qrcode: String,
  purpose: String,
  dosage: String,
  sideEffects: String,
  搭配建议: String,
  contraindications: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Medicine', medicineSchema);
