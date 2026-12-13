const Muse = require('../models/Muse');

const getAll = async (req, res) => {
  try {
    const filter = { visible: true };
    if (req.query.featured === 'true') filter.featured = true;

    const muses = await Muse.find(filter)
      .sort({ order: 1 })
      .populate('disciplines', 'slug title');

    res.json(muses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBySlug = async (req, res) => {
  try {
    const muse = await Muse.findOne({ slug: req.params.slug, visible: true })
      .populate('disciplines', 'slug title definition');

    if (!muse) return res.status(404).json({ message: 'Muse not found' });
    res.json(muse);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, getBySlug };
