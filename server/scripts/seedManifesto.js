/**
 * Seed the Manifesto with striking, on-brand principles for the House.
 * Run: node scripts/seedManifesto.js  (from server folder)
 * Or:  npm run seed:manifesto
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Manifesto = require('../models/Manifesto');

const MANIFESTO_ITEMS = [
  {
    number: 'I',
    text: 'The House is built on standards, not convenience. Only those who hold the standard enter.',
  },
  {
    number: 'II',
    text: 'Eroticism is deliberate creation. It demands presence, intelligence, and the courage to meet another soul without reducing them to object or fantasy.',
  },
  {
    number: 'III',
    text: 'A Muse is untamed by design. She does not perform to script; she shapes the encounter with her own creative force, boundaries, and vision.',
  },
  {
    number: 'IV',
    text: 'Consent is the floor, not the ceiling. The work goes beyond permission into the territory of mutual regard, clarity, and the dignity of both parties.',
  },
  {
    number: 'V',
    text: 'Discretion is not secrecy—it is respect. What is shared in the House stays in the House; identity and story are held with care.',
  },
  {
    number: 'VI',
    text: 'The body speaks a language. Somatics, kink, and femme are three doors into that language; each Muse holds the keys to the rooms she chooses to open.',
  },
  {
    number: 'VII',
    text: 'The guest who enters with curiosity, honesty, and respect is met in kind. The House turns away those who seek to take, perform, or diminish.',
  },
  {
    number: 'VIII',
    text: 'The collective is only as strong as its members. Every Muse is both protected and accountable to the standards that keep the House intact.',
  },
  {
    number: 'IX',
    text: 'Creation is erotic. Eroticism is deliberate. A Muse holds both—and the House exists to honour that holding.',
  },
  {
    number: 'X',
    text: 'There is no back door. No shortcut. The way in is through the manifesto, the disciplines, and the willingness to meet the standard.',
  },
];

async function seedManifesto() {
  await connectDB();

  try {
    let manifesto = await Manifesto.findOne();
    if (manifesto) {
      manifesto.items = MANIFESTO_ITEMS;
      await manifesto.save();
      console.log('Manifesto updated with', MANIFESTO_ITEMS.length, 'items.');
    } else {
      await Manifesto.create({ items: MANIFESTO_ITEMS });
      console.log('Manifesto created with', MANIFESTO_ITEMS.length, 'items.');
    }
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seedManifesto();
