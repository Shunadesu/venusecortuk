const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    muse: { type: mongoose.Schema.Types.ObjectId, ref: 'Muse', required: true },
    /** Duration label from fees table (e.g. "2 hours") */
    durationLabel: { type: String, trim: true },
    /** Price in € at time of booking (optional) */
    price: { type: Number },
    /** Desired date (ISO date string or Date) */
    date: { type: String, required: true, trim: true },
    /** Desired time (e.g. "14:00") */
    time: { type: String, required: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    preferredContact: {
      type: String,
      enum: ['email', 'phone'],
      default: 'email',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
