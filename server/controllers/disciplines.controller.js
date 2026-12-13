const Discipline = require('../models/Discipline');

const getAll = async (req, res) => {
  try {
    const disciplines = await Discipline.find({ visible: true }).sort({ order: 1 });
    res.json(disciplines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBySlug = async (req, res) => {
  try {
    const discipline = await Discipline.findOne({ slug: req.params.slug, visible: true });
    if (!discipline) return res.status(404).json({ message: 'Discipline not found' });
    res.json(discipline);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, getBySlug };
