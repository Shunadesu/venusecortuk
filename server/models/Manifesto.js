const mongoose = require('mongoose');

const manifestoItemSchema = new mongoose.Schema(
  {
    number: { type: String, required: true },
    text: { type: String, required: true },
    visible: { type: Boolean, default: true },
  },
  { _id: false }
);

const manifestoSchema = new mongoose.Schema(
  {
    items: [manifestoItemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Manifesto', manifestoSchema);
