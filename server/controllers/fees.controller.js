const Fee = require('../models/Fee');

/** Default fee rows when no document exists in DB (matches admin Fees page defaults). */
const DEFAULT_FEE_ROWS = [
  { durationKey: '2h', label: '2 Hours', sweet: 800, premium: 1000, excellente: 1200, elite: 1500 },
  { durationKey: '3h', label: '3 Hours', sweet: 1100, premium: 1400, excellente: 1600, elite: 2000 },
  { durationKey: '4h', label: '4 Hours', sweet: 1400, premium: 1800, excellente: 2000, elite: 2500 },
  { durationKey: '6h', label: '6 Hours', sweet: 1900, premium: 2400, excellente: 2700, elite: 3200 },
  { durationKey: '8h', label: '8 Hours', sweet: 2400, premium: 3000, excellente: 3400, elite: 4000 },
  { durationKey: '12h', label: '12 Hours', sweet: 2600, premium: 3200, excellente: 3600, elite: 4200 },
  { durationKey: '18h', label: '18 Hours', sweet: 2650, premium: 3300, excellente: 3700, elite: 4300 },
  { durationKey: '1day', label: 'One Day (up to 24h)', sweet: 2700, premium: 3200, excellente: 3400, elite: 3500 },
  { durationKey: '2days', label: 'Two Days (up to 48h)', sweet: 3800, premium: 4600, excellente: 5200, elite: 5500 },
  { durationKey: 'additional_day', label: 'Each additional Day', sweet: 1100, premium: 1400, excellente: 1800, elite: 2000 },
];

const getAll = async (req, res) => {
  try {
    const doc = await Fee.findOne();
    const rows = Array.isArray(doc?.rows) && doc.rows.length > 0 ? doc.rows : DEFAULT_FEE_ROWS;
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll };
