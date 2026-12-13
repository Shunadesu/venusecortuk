const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    hometown: { type: String, trim: true },
    availableIn: { type: String, trim: true },
    age: { type: String, trim: true },
    occupation: { type: String, trim: true },
    height: { type: String, trim: true },
    measurements: { type: String, trim: true },
    braSize: { type: String, trim: true },
    shoeSize: { type: String, trim: true },
    wardrobe: { type: String, trim: true },
    nationality: { type: String, trim: true },
    languages: { type: String, trim: true },
    interests: { type: String, trim: true },
    hobbiesSports: { type: String, trim: true },
    drinks: { type: String, trim: true },
    cuisine: { type: String, trim: true },
    music: { type: String, trim: true },
    perfume: { type: String, trim: true },
    tattoos: { type: String, trim: true },
    piercings: { type: String, trim: true },
    smoker: { type: String, trim: true },
    eyecolour: { type: String, trim: true },
  },
  { _id: false }
);

const museSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: { type: String, trim: true },
    /** Short intro paragraphs (before profile block) */
    intro: { type: String, trim: true },
    /** Structured profile key-value (hometown, age, height, etc.) */
    profile: { type: profileSchema, default: () => ({}) },
    /** Tags for "My preferences in erotic experiences" */
    eroticPreferences: [{ type: String, trim: true }],
    /** Legacy / free-form full bio (optional if using intro + profile + eroticPreferences) */
    bio: { type: String },
    imageUrl: { type: String },
    gallery: [{ type: String }],
    disciplines: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Discipline' }],
    /** Pricing tier: sweet | premium | excellente | elite (uses shared fee table) */
    tier: { type: String, enum: ['sweet', 'premium', 'excellente', 'elite'], default: 'sweet', trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Muse', museSchema);
