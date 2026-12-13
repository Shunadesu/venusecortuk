/**
 * Seed single Muse: Monica
 * Run (from server folder):
 *   node scripts/seedMonica.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Muse = require('../models/Muse');
const Discipline = require('../models/Discipline');

async function seedMonica() {
  await connectDB();

  const disciplines = await Discipline.find({ slug: { $in: ['kink', 'somatics', 'femme'] } });
  const disciplineIds = disciplines.map((d) => d._id);

  const data = {
    name: 'Monica',
    slug: 'monica-munich',
    title: 'Premium High Class Companion Monica',
    intro: `Hi, I'm Monica ✨

A blonde woman with an elegant charisma, sensual presence and a natural lightness that immediately inspires. My style is feminine, stylish and playful at the same time - a harmonious blend of elegance and joie de vivre.

What makes me special is not only my external appearance, but the warm, positive energy I bring with me. My smile is honest, my gaze is inviting, and my manner creates an atmosphere in which you immediately feel comfortable.

Away from my exclusive lifestyle, I enjoy the beautiful sides of life: travelling to special places, inspiring encounters, stylish evenings and unforgettable moments. I love discovering new worlds and savouring life in all its diversity.

I am spontaneous, cheerful and enjoy deep conversations as well as light, exciting adventures. Authenticity, style and a feeling for special moments are particularly important to me.

For me, luxury does not only mean appearance, but the feeling of experiencing every moment intensively and creating something unique together.

✨ Let's create unforgettable moments.

-Monica`,
    profile: {
      hometown: 'Moscow',
      availableIn: 'Munich, Germany',
      age: '23',
      occupation: 'Model, Fitness Coach, TV Host',
      height: '176cm',
      measurements: '90-64-94',
      braSize: '32B Natural',
      shoeSize: '39',
      wardrobe: 'Sexy, casual, Fancy',
      nationality: 'Russian',
      languages: 'Russian (native), English (fluent), German (fluent)',
      interests: 'Traveling, wellness, shopping',
      hobbiesSports: 'Gym, running',
      drinks: 'Wine, water',
      cuisine: 'Asian, Spanish food',
      music: 'Jazz',
      perfume: 'Chanel',
      tattoos: 'None',
      piercings: 'None',
      smoker: 'Non-Smoker, tolerating smoker',
      eyecolour: 'Blue',
    },
    eroticPreferences: [],
    bio: '',
    imageUrl: '',
    gallery: [],
    disciplines: disciplineIds,
    featured: true,
    order: 3,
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

seedMonica();
