/**
 * Seed single Muse: Valentina
 * Run (from server folder):
 *   node scripts/seedValentina.js
 * Or add to package.json: "seed:valentina": "node scripts/seedValentina.js"
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Muse = require('../models/Muse');
const Discipline = require('../models/Discipline');

async function seedValentina() {
  await connectDB();

  const disciplines = await Discipline.find({ slug: { $in: ['kink', 'somatics', 'femme'] } });
  const disciplineIds = disciplines.map((d) => d._id);

  const data = {
    name: 'Valentina',
    slug: 'valentina-london',
    title: 'Excellent Escort Model Valentina',
    intro: `Hey, I'm Valentina!

I'm a woman of fire and instinct — passionate, untamed, and irresistibly magnetic. I thrive on intense connections and the thrill of discovering someone new. There's something electric about the way I move, the way I look at you, the way I let desire unfold naturally.

My energy is wild yet inviting, drawing you closer without a single word. I love surrendering to the moment, feeling the spark build, letting chemistry take control. With me, nothing feels forced — it's raw, playful, and deliciously unpredictable.

I'm adventurous, daring, and not afraid to explore what excites us both. I laugh loudly, live boldly, and follow my impulses without hesitation. If you're ready for something intoxicating, something that lingers long after it's over, I can't wait to lose ourselves in it together.`,
    profile: {
      hometown: 'London',
      availableIn: 'London, Europe-wide',
      age: '27',
      occupation: 'Tax consultant, Model',
      height: '168cm',
      measurements: '86-65-85',
      braSize: '75C soft silicon',
      shoeSize: '39',
      wardrobe: 'Sexy, casual, Fancy',
      nationality: 'Spain, resident in London',
      languages: 'English (fluent), Spanish (fluent)',
      interests: 'Traveling, wellness, shopping',
      hobbiesSports: 'Gym, running',
      drinks: 'Champagne, water',
      cuisine: 'Italian, Spanish food',
      music: 'R&B music',
      perfume: 'Burberry Goddess',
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
    featured: false,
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

seedValentina();
