/**
 * Seed single Muse: Jennifer
 * Run (from server folder):
 *   node scripts/seedJennifer.js
 * Or via npm script: npm run seed:jennifer
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Muse = require('../models/Muse');
const Discipline = require('../models/Discipline');

async function seedJennifer() {
  await connectDB();

  // Dynamically resolve discipline ObjectIds
  const disciplines = await Discipline.find({ slug: { $in: ['kink', 'somatics', 'femme'] } });
  const disciplineIds = disciplines.map((d) => d._id);

  const data = {
    name: 'Jennifer',
    slug: 'jennifer-munich',
    title: 'Excellent Escort Model Jennifer',
    intro: `Hey, I'm Jennifer!

I'm a passionate and sensual woman with a natural, open personality. I love meeting new people and sharing beautiful moments together. With my positive energy and warm smile, I create an atmosphere where you'll immediately feel comfortable and at ease.

My body is sure to captivate you, and my easygoing nature makes it simple for you to relax and just enjoy the moment. I'm spontaneous, affectionate, and always open to new adventures – and there's always room for laughter, because I like to keep things light and carefree.

I'm really looking forward to getting to know you and spending an unforgettable time together!`,
    profile: {
      hometown: 'Munich',
      availableIn: 'Munich, Europe-wide',
      age: '24',
      occupation: 'Student/Model',
      height: '175cm',
      measurements: '86-59-92',
      braSize: '34DD soft silicon',
      shoeSize: '39',
      wardrobe: 'Feminine, casual, sporty',
      nationality: 'Venezuelan, resident in Germany',
      languages: 'English (fluent), Spanish (native), Portuguese (fluent), German (A2-learning)',
      interests: 'Traveling, wellness, shopping',
      hobbiesSports: 'Gym, running',
      drinks: 'White wine, champagne, water',
      cuisine: 'Italian, Sushi',
      music: 'Techno, House',
      perfume: 'Burberry Godess',
      tattoos: 'None',
      piercings: 'None',
      smoker: 'Non-Smoker, tolerating smoker',
      eyecolour: 'Brown',
    },
    eroticPreferences: [
      'Club visits (by arrangement)',
      'COB',
      'COF',
      'Dates with couples',
      'Deep throat',
      'French eroticism',
      'Tongue kissing',
      'Stripping',
      'Soft dominant',
      'Role play',
      'PSE',
      'Light bondage (active)',
      'Light bondage (passive)',
      'GFE',
      'Frivolous outings',
      'Erotic massages',
      'Duo dates (threesome)',
      'Dirty talk',
      'Devoted escort',
      '69 position',
      'Cunnilingus',
    ],
    bio: '',
    imageUrl: '',
    gallery: [],
    disciplines: disciplineIds,
    featured: true,
    order: 0,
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

seedJennifer();

