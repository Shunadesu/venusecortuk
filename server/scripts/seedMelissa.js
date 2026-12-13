/**
 * Seed single Muse: Melissa
 * Run (from server folder):
 *   node scripts/seedMelissa.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Muse = require('../models/Muse');
const Discipline = require('../models/Discipline');

async function seedMelissa() {
  await connectDB();

  const disciplines = await Discipline.find({ slug: { $in: ['kink', 'somatics', 'femme'] } });
  const disciplineIds = disciplines.map((d) => d._id);

  const data = {
    name: 'Melissa',
    slug: 'melissa-dubai',
    title: 'Elite High Class Companion Melissa',
    intro: `Hi, I'm Melissa.

I'm a woman who moves through life with passion, curiosity, and a radiant love for every moment. My energy is vibrant and expressive — whether in front of the camera, on stage, or sharing inspiring moments with my audience.

As an actress and influencer, I believe in the power of emotion, storytelling, and authentic connection. I love transforming ideas into experiences, bringing characters to life, and creating moments that make people smile, dream, and feel inspired.

My personality is joyful, adventurous, and full of warmth. I laugh easily, embrace spontaneity, and follow creativity wherever it leads me. For me, every project is an opportunity to explore something new and share positive energy with the world.

Through my work, I aim to celebrate confidence, beauty, and the excitement of living fully. If you're looking for someone who brings light, enthusiasm, and genuine passion to every collaboration, I would love to create something unforgettable together.

✨ Let's create, inspire, and enjoy the journey.

-Melissa`,
    profile: {
      hometown: 'Dubai',
      availableIn: 'Dubai, UAE',
      age: '24',
      occupation: 'Influencer, Actress',
      height: '163cm',
      measurements: '90-63-90',
      braSize: '75C soft silicon',
      shoeSize: '39',
      wardrobe: 'Sexy, casual, Fancy',
      nationality: 'Spain',
      languages: 'English (fluent), Spanish (fluent)',
      interests: 'Traveling, wellness, shopping',
      hobbiesSports: 'Gym, running',
      drinks: 'Prosecco, water',
      cuisine: 'Asian, Spanish food',
      music: 'R&B',
      perfume: 'Chanel',
      tattoos: 'None',
      piercings: 'None',
      smoker: 'Non-Smoker, tolerating smoker',
      eyecolour: 'Brown',
    },
    eroticPreferences: [],
    bio: '',
    imageUrl: '',
    gallery: [],
    disciplines: disciplineIds,
    featured: true,
    order: 1,
    visible: true,
  };

  try {
    const existing = await Muse.findOne({ slug: data.slug });
    if (existing) {
      await Muse.findByIdAndUpdate(existing._id, data);
      console.log('Muse updated:', data.slug);
    } else {
      await Muse.create(data);
      console.log('Muse created:', data.slug);
    }
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seedMelissa();
