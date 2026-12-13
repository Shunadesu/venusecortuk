/**
 * Seed single Muse: Marie
 * Run (from server folder):
 *   node scripts/seedMarie.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Muse = require('../models/Muse');

async function seedMarie() {
  await connectDB();

  const data = {
    name: 'Marie',
    slug: 'marie-frankfurt',
    title: 'Premium High Class Model Marie',
    intro: `Hi, I'm Marie.

I'm a black-haired girl with a bright spirit and a love for life's beautiful moments. My presence is warm, feminine, and full of positive energy. People often notice my expressive eyes, my playful smile, and the joyful aura I bring wherever I go.

Outside of my work, I'm someone who truly enjoys life. I love spending time with my family, sharing laughter, traveling, discovering new places, and making memories with the people who matter most to me. Those moments keep me grounded and inspire the positive energy I bring to everything I do.

My personality is spontaneous, warm, and full of life. I enjoy good conversations, fun adventures, and surrounding myself with people who appreciate authenticity, kindness, and good vibes.

For me, life is about enjoying the moment, spreading joy, and creating experiences that feel genuine and unforgettable.

✨ Let's create something beautiful together.

-Marie`,
    profile: {
      hometown: 'Frankfurt',
      availableIn: 'Frankfurt, Germany',
      age: '29',
      occupation: 'Waitress',
      height: '170cm',
      measurements: '90-63-90',
      braSize: 'C Natural',
      shoeSize: '39',
      wardrobe: 'Sexy, casual, Fancy',
      nationality: 'Iran',
      languages: 'English (fluent), German (fluent)',
      interests: 'Traveling, wellness, shopping',
      hobbiesSports: 'Gym, running',
      drinks: 'Wine, water',
      cuisine: 'Asian, Spanish food',
      music: 'R&B',
      perfume: 'Dior',
      tattoos: 'None',
      piercings: 'None',
      smoker: 'Non-Smoker, tolerating smoker',
      eyecolour: 'Brown',
    },
    eroticPreferences: [],
    bio: '',
    imageUrl: '',
    gallery: [],
    disciplines: [],
    featured: true,
    order: 2,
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

seedMarie();
