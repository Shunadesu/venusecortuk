const mongoose = require('mongoose');

const feeRowSchema = new mongoose.Schema(
  {
    durationKey: { type: String, trim: true },
    label: { type: String, trim: true },
    sweet: { type: Number, default: 0 },
    premium: { type: Number, default: 0 },
    excellente: { type: Number, default: 0 },
    elite: { type: Number, default: 0 },
  },
  { _id: false }
);

const feeSchema = new mongoose.Schema(
  {
    /** Single document: rows hold duration × tier matrix */
    rows: [feeRowSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Fee', feeSchema);
