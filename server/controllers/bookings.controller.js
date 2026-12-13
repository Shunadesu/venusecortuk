const Booking = require('../models/Booking');

const submitBooking = async (req, res) => {
  try {
    const {
      museId,
      durationLabel,
      price,
      date,
      time,
      firstName,
      lastName,
      email,
      phone,
      preferredContact,
    } = req.body;

    if (!museId || !date || !time || !firstName || !lastName || !email) {
      return res.status(400).json({
        message: 'Missing required fields: museId, date, time, firstName, lastName, email',
      });
    }

    const booking = await Booking.create({
      muse: museId,
      durationLabel: durationLabel || undefined,
      price: price != null ? Number(price) : undefined,
      date: String(date).trim(),
      time: String(time).trim(),
      firstName: String(firstName).trim(),
      lastName: String(lastName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : undefined,
      preferredContact: preferredContact === 'phone' ? 'phone' : 'email',
    });

    res.status(201).json({ message: 'Booking received', id: booking._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { submitBooking };
