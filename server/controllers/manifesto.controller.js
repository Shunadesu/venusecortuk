const Manifesto = require('../models/Manifesto');

const DEFAULT_ITEMS = [
  { number: 'I',    text: 'One enters with regard. For self, for the other, for the work, and a commitment to the art they are shaping together.' },
  { number: 'II',   text: 'Boundaries create the shape of the work. They are known, held, and communicated without wavering or pressure.' },
  { number: 'III',  text: 'Erotic intelligence is essential. The work demands depth: the ability to read, respond, hold, and create meaning beyond technique.' },
  { number: 'IV',   text: 'Transparency strengthens the encounter. Honesty with self and Muse determines the depth the session can reach.' },
  { number: 'V',    text: 'Engagement starts with respect. Respect begins before the session: reading with care, honoring the Muse\'s terms, and treating the work as something to step into, not extract from.' },
  { number: 'VI',   text: 'The body is read with intelligence, not assumption. Interpretation never replaces listening.' },
  { number: 'VII',  text: 'The work carries a signature. Each Muse shapes the experience with their own creative force.' },
  { number: 'VIII', text: 'Identity is held with discretion. What is shared stays contained; what is witnessed is not exposed.' },
  { number: 'IX',   text: 'The House is held collectively. Each Muse\'s choices strengthen or weaken the culture around them.' },
  { number: 'X',    text: 'The House acts with fairness and discernment. It offers opportunity, protection of integrity, and room to evolve.' },
  { number: 'XI',   text: 'Erotic work carries dignity. The House rejects harm, manipulation, and the reduction of intimate practice to transaction.' },
  { number: 'XII',  text: 'Belonging is alignment, not appearance. It is earned through creative force, boundary, intelligence, and the soul one brings into the work.' },
];

const get = async (req, res) => {
  try {
    let manifesto = await Manifesto.findOne();
    if (!manifesto) manifesto = await Manifesto.create({ items: DEFAULT_ITEMS });
    const items = (manifesto.items || []).filter((item) => item.visible !== false);
    res.json({ ...manifesto.toObject(), items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { get };
