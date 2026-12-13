const mongoose = require('mongoose');

const disciplineSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: { type: String, required: [true, 'Title is required'], trim: true },
    /** Dictionary-style: pronunciation e.g. "/kıŋk/" */
    pronunciation: { type: String, trim: true },
    /** Dictionary-style: part of speech e.g. "noun" */
    partOfSpeech: { type: String, trim: true },
    /** Short definition (one line) e.g. "A form of sexual behavior involving..." */
    definition: { type: String, trim: true },
    /** Extended definition / philosophy paragraph(s) */
    description: { type: String, trim: true },
    /** List of practices (e.g. "dominance or submission", "sensory play") */
    includes: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Discipline', disciplineSchema);
