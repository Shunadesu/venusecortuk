const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Muse = require('../models/Muse');
const Discipline = require('../models/Discipline');
const Manifesto = require('../models/Manifesto');
const ContactMessage = require('../models/ContactMessage');
const Booking = require('../models/Booking');
const Subscriber = require('../models/Subscriber');
const SiteSettings = require('../models/SiteSettings');
const Fee = require('../models/Fee');

// ─── Auth ──────────────────────────────────────────────────────────────────

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, role: 'admin' }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Site Settings ─────────────────────────────────────────────────────────

const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = await SiteSettings.create({});
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateSiteSettings = async (req, res) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ─── Muses ─────────────────────────────────────────────────────────────────

const getMuses = async (req, res) => {
  try {
    const muses = await Muse.find().sort({ order: 1 }).populate('disciplines', 'slug title');
    res.json(muses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const parseMuseBody = (body) => {
  const data = { ...body };
  if (typeof data.disciplines === 'string') {
    try {
      data.disciplines = JSON.parse(data.disciplines);
    } catch {
      data.disciplines = [];
    }
  }
  if (typeof data.featured === 'string') data.featured = data.featured === 'true';
  if (typeof data.order === 'string') data.order = Number(data.order);
  if (typeof data.gallery === 'string') {
    try {
      const parsed = JSON.parse(data.gallery);
      data.gallery = Array.isArray(parsed)
        ? parsed.filter((url) => typeof url === 'string' && url.trim().length > 0)
        : [];
    } catch {
      // if gallery is not valid JSON we ignore it
      delete data.gallery;
    }
  } else if (Array.isArray(data.gallery)) {
    data.gallery = data.gallery.filter((url) => typeof url === 'string' && url.trim().length > 0);
  }
  if (typeof data.intro === 'string') data.intro = data.intro.trim() || undefined;
  if (typeof data.profile === 'string') {
    try {
      data.profile = JSON.parse(data.profile);
    } catch {
      delete data.profile;
    }
  }
  if (typeof data.eroticPreferences === 'string') {
    try {
      const arr = JSON.parse(data.eroticPreferences);
      data.eroticPreferences = Array.isArray(arr)
        ? arr.filter((s) => typeof s === 'string' && s.trim().length > 0).map((s) => s.trim())
        : [];
    } catch {
      data.eroticPreferences = [];
    }
  } else if (Array.isArray(data.eroticPreferences)) {
    data.eroticPreferences = data.eroticPreferences
      .filter((s) => typeof s === 'string' && s.trim().length > 0)
      .map((s) => s.trim());
  }
  return data;
};

const applyMuseFiles = (req, data) => {
  const filesArray = Array.isArray(req.files)
    ? req.files
    : req.files && Array.isArray(req.files.images)
    ? req.files.images
    : req.file
    ? [req.file]
    : [];

  if (!filesArray.length) return data;

  const uploadedPaths = filesArray.map((f) => `/uploads/${f.filename}`);

  // First image acts as the primary image unless one is already explicitly set
  if (!data.imageUrl) {
    // Support legacy imageUrl passed in body
    data.imageUrl = uploadedPaths[0];
  }

  const existingGallery = Array.isArray(data.gallery) ? data.gallery : [];
  const extraImages = uploadedPaths.slice(1);

  if (extraImages.length || existingGallery.length) {
    data.gallery = [...existingGallery, ...extraImages];
  }

  return data;
};

const createMuse = async (req, res) => {
  try {
    let data = parseMuseBody(req.body);
    data = applyMuseFiles(req, data);
    const muse = await Muse.create(data);
    res.status(201).json(muse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateMuse = async (req, res) => {
  try {
    let data = parseMuseBody(req.body);
    data = applyMuseFiles(req, data);
    const muse = await Muse.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!muse) return res.status(404).json({ message: 'Muse not found' });
    res.json(muse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteMuse = async (req, res) => {
  try {
    const muse = await Muse.findByIdAndDelete(req.params.id);
    if (!muse) return res.status(404).json({ message: 'Muse not found' });
    res.json({ message: 'Muse deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Disciplines ───────────────────────────────────────────────────────────

const DISCIPLINE_FIELDS = [
  'slug',
  'title',
  'pronunciation',
  'partOfSpeech',
  'definition',
  'description',
  'includes',
  'order',
  'visible',
];

function parseDisciplineBody(body) {
  const data = {};
  for (const key of DISCIPLINE_FIELDS) {
    if (body[key] !== undefined) {
      if (key === 'includes' && Array.isArray(body[key])) data[key] = body[key];
      else if (key === 'includes' && typeof body[key] === 'string') {
        data[key] = body[key]
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
      } else if (key === 'order') data[key] = Number(body[key]) || 0;
      else if (key === 'visible') data[key] = body[key] === true || body[key] === 'true';
      else data[key] = body[key] == null ? '' : String(body[key]).trim();
    }
  }
  return data;
}

const getDisciplines = async (req, res) => {
  try {
    const disciplines = await Discipline.find().sort({ order: 1 });
    res.json(disciplines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createDiscipline = async (req, res) => {
  try {
    const data = parseDisciplineBody(req.body);
    const discipline = await Discipline.create(data);
    res.status(201).json(discipline);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateDiscipline = async (req, res) => {
  try {
    const data = parseDisciplineBody(req.body);
    const discipline = await Discipline.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!discipline) return res.status(404).json({ message: 'Discipline not found' });
    res.json(discipline);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteDiscipline = async (req, res) => {
  try {
    const discipline = await Discipline.findByIdAndDelete(req.params.id);
    if (!discipline) return res.status(404).json({ message: 'Discipline not found' });
    res.json({ message: 'Discipline deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Manifesto ─────────────────────────────────────────────────────────────

const getManifesto = async (req, res) => {
  try {
    let manifesto = await Manifesto.findOne();
    if (!manifesto) manifesto = await Manifesto.create({ items: [] });
    res.json(manifesto);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Whole-list save (kept for compatibility)
const updateManifesto = async (req, res) => {
  try {
    const items = (Array.isArray(req.body.items) ? req.body.items : [])
      .map((item) => ({
        number: String(item?.number ?? '').trim(),
        text: String(item?.text ?? '').trim(),
        visible: item?.visible !== false,
      }))
      .filter((item) => item.number || item.text);
    const manifesto = await Manifesto.findOneAndUpdate(
      {},
      { items },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(manifesto);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const parseManifestoItem = (body) => {
  const number = String(body?.number ?? '').trim();
  const text = String(body?.text ?? '').trim();
  if (!number || !text) throw new Error('Number and text are required');
  const item = { number, text };
  if (body?.visible !== undefined) item.visible = body.visible === true || body.visible === 'true';
  return item;
};

const getManifestoDoc = async () => {
  let manifesto = await Manifesto.findOne();
  if (!manifesto) manifesto = await Manifesto.create({ items: [] });
  return manifesto;
};

const createManifestoItem = async (req, res) => {
  try {
    const item = parseManifestoItem(req.body);
    const manifesto = await getManifestoDoc();
    manifesto.items.push(item);
    await manifesto.save();
    res.status(201).json(manifesto);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateManifestoItem = async (req, res) => {
  try {
    const index = Number(req.params.index);
    const manifesto = await getManifestoDoc();
    const item = manifesto.items[index];
    if (!item) return res.status(404).json({ message: 'Manifesto item not found' });
    if (req.body.number !== undefined || req.body.text !== undefined) {
      const parsed = parseManifestoItem({ ...item.toObject(), ...req.body });
      item.number = parsed.number;
      item.text = parsed.text;
    }
    if (req.body.visible !== undefined) {
      item.visible = req.body.visible === true || req.body.visible === 'true';
    }
    await manifesto.save();
    res.json(manifesto);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteManifestoItem = async (req, res) => {
  try {
    const index = Number(req.params.index);
    const manifesto = await getManifestoDoc();
    if (!manifesto.items[index]) return res.status(404).json({ message: 'Manifesto item not found' });
    manifesto.items.splice(index, 1);
    await manifesto.save();
    res.json(manifesto);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Contact Channels ──────────────────────────────────────────────────────

const getContactChannels = async (req, res) => {
  try {
    const settings = await SiteSettings.findOne().select('contactChannels');
    res.json(settings?.contactChannels || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateContactChannels = async (req, res) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      { $set: { contactChannels: req.body.channels || [] } },
      { new: true, upsert: true }
    );
    res.json(settings?.contactChannels || []);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ─── Fees (price table by tier) ─────────────────────────────────────────────

const getFees = async (req, res) => {
  try {
    const doc = await Fee.findOne();
    res.json(doc?.rows ?? []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateFees = async (req, res) => {
  try {
    const rows = Array.isArray(req.body.rows) ? req.body.rows : [];
    const doc = await Fee.findOneAndUpdate(
      {},
      { $set: { rows } },
      { new: true, upsert: true }
    );
    res.json(doc?.rows ?? []);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ─── Subscribers ───────────────────────────────────────────────────────────

const getSubscribers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const subscribers = await Subscriber.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await Subscriber.countDocuments();
    res.json({ subscribers, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Contact Messages ──────────────────────────────────────────────────────

const getMessages = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const filter = {};
    if (req.query.read !== undefined) filter.read = req.query.read === 'true';
    if (req.query.channel) filter.channel = req.query.channel;

    const messages = await ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await ContactMessage.countDocuments(filter);
    res.json({ messages, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markMessageRead = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!message) return res.status(404).json({ message: 'Message not found' });
    res.json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Bookings ───────────────────────────────────────────────────────────────

const getBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const filter = {};
    if (req.query.read !== undefined) filter.read = req.query.read === 'true';
    if (req.query.status) filter.status = req.query.status;
    if (req.query.museId) filter.muse = req.query.museId;

    const bookings = await Booking.find(filter)
      .populate('muse', 'name slug')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await Booking.countDocuments(filter);
    res.json({ bookings, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markBookingRead = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    ).populate('muse', 'name slug');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Users ─────────────────────────────────────────────────────────────────

const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const users = await User.find({ role: 'user' })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await User.countDocuments({ role: 'user' });
    res.json({ users, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── Uploads ───────────────────────────────────────────────────────────────

const UPLOADS_DIR = path.join(__dirname, '../uploads');

const deleteUpload = async (req, res) => {
  try {
    const filename = path.basename(String(req.params.filename || ''));
    const filePath = path.join(UPLOADS_DIR, filename);
    if (!filename || !filePath.startsWith(UPLOADS_DIR)) {
      return res.status(400).json({ message: 'Invalid filename' });
    }
    if (!fs.existsSync(filePath)) {
      return res.json({ message: 'File already removed' });
    }
    fs.unlinkSync(filePath);
    res.json({ message: 'File deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  login,
  getSiteSettings,
  updateSiteSettings,
  getMuses,
  createMuse,
  updateMuse,
  deleteMuse,
  getDisciplines,
  createDiscipline,
  updateDiscipline,
  deleteDiscipline,
  getManifesto,
  updateManifesto,
  createManifestoItem,
  updateManifestoItem,
  deleteManifestoItem,
  getContactChannels,
  updateContactChannels,
  getFees,
  updateFees,
  getSubscribers,
  getMessages,
  markMessageRead,
  getBookings,
  markBookingRead,
  getUsers,
  deleteUpload,
};
