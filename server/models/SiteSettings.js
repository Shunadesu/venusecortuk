const mongoose = require('mongoose');

const contactChannelSchema = new mongoose.Schema(
  {
    label: { type: String },
    role: { type: String },
    email: { type: String },
    /** Phone number or WhatsApp link e.g. tel:+4915234628558 or https://wa.me/49... */
    link: { type: String },
    visible: { type: Boolean, default: true },
  },
  { _id: false }
);

const contactAccordionSchema = new mongoose.Schema(
  { title: { type: String }, body: { type: String } },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    brandName: { type: String, default: 'Venusescort' },
    slogan: { type: String, default: '' },
    heroImageUrl: { type: String },
    instagramUrl: { type: String },
    facebookUrl: { type: String },
    whatsappUrl: { type: String },
    telegramUrl: { type: String },
    emailUrl: { type: String },
    termsText: { type: String },
    contactChannels: [contactChannelSchema],
    /** Intro text for contact page (left column) */
    contactIntro: { type: String },
    /** Agency hours e.g. "Mon–Fri: 10:00 – 20:00" */
    agencyHours: { type: String },
    /** Accordion items for contact page e.g. Order formula, Payment options */
    contactAccordions: [contactAccordionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
