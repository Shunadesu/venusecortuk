const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema(
  {
    ipAddress: { type: String, required: true, trim: true },
    visitedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Compound unique index: 1 IP chỉ 1 bản ghi/ngày
visitSchema.index({ ipAddress: 1, visitedAt: 1 }, { unique: true });

module.exports = mongoose.model('Visit', visitSchema);
