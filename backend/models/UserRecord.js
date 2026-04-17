const mongoose = require('mongoose');

const userRecordSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine',
  },
  medicineName: {
    type: String,
    required: true,
  },
  queryTime: {
    type: Date,
    default: Date.now,
  },
  isFavorite: {
    type: Boolean,
    default: false,
  },
});

userRecordSchema.index({ userId: 1, queryTime: -1 });

module.exports = mongoose.model('UserRecord', userRecordSchema);
