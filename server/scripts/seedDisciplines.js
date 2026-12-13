/**
 * Seed disciplines: KINK, SOMATICS, FEMME.
 * Run: npm run seed:disciplines
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Discipline = require('../models/Discipline');

const DISCIPLINES = [
  { slug: 'kink', title: 'Kink', definition: 'The art of intensity.', order: 0 },
  { slug: 'somatics', title: 'Somatics', definition: 'Slow, deliberate, unnervingly honest.', order: 1 },
  { slug: 'femme', title: 'Femme', definition: 'Where the erotic fully belongs to her.', order: 2 },
];

async function seedDisciplines() {
  await connectDB();

  try {
    for (const d of DISCIPLINES) {
      const existing = await Discipline.findOne({ slug: d.slug });
      if (existing) {
        await Discipline.findByIdAndUpdate(existing._id, d);
        console.log('Updated:', d.slug);
      } else {
        await Discipline.create(d);
        console.log('Created:', d.slug);
      }
    }
    console.log('Disciplines seeded.');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seedDisciplines();
