const Visit = require('../models/Visit');

// Extract client IP address
function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || '';
}

// Normalize date to start of day in UTC
function startOfDay(date = new Date()) {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

// Normalize date to end of day in UTC
function endOfDay(date = new Date()) {
  const d = new Date(date);
  d.setUTCHours(23, 59, 59, 999);
  return d;
}

// Track a visit - call on any public page load
exports.trackVisit = async (req, res) => {
  try {
    const rawIp = getClientIp(req);
    const ip = rawIp.replace(/,.*$/, '').trim();

    if (!ip || ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1') {
      return res.status(200).json({ tracked: false, reason: 'local_ip' });
    }

    const today = startOfDay();

    await Visit.findOneAndUpdate(
      { ipAddress: ip, visitedAt: { $gte: today, $lte: endOfDay(today) } },
      { ipAddress: ip, visitedAt: today },
      { upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({ tracked: true });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(200).json({ tracked: false, reason: 'already_tracked' });
    }
    console.error('trackVisit error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Get today's visit count
exports.getTodayCount = async (req, res) => {
  try {
    const today = startOfDay();
    const count = await Visit.countDocuments({
      visitedAt: { $gte: today, $lte: endOfDay(today) },
    });
    res.status(200).json({ today: count });
  } catch (err) {
    console.error('getTodayCount error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Get daily stats for the last N days (default 30)
exports.getDailyStats = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = startOfDay(new Date(Date.now() - (days - 1) * 24 * 60 * 60 * 1000));

    const stats = await Visit.aggregate([
      {
        $match: { visitedAt: { $gte: startDate } },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$visitedAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const total = await Visit.countDocuments({ visitedAt: { $gte: startDate } });

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayCount = await Visit.countDocuments({
      visitedAt: { $gte: startOfDay(yesterday), $lte: endOfDay(yesterday) },
    });

    const today = startOfDay();
    const todayCount = await Visit.countDocuments({
      visitedAt: { $gte: today, $lte: endOfDay(today) },
    });

    res.status(200).json({
      total,
      today: todayCount,
      yesterday: yesterdayCount,
      days: stats.map((s) => ({ date: s._id, count: s.count })),
    });
  } catch (err) {
    console.error('getDailyStats error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
