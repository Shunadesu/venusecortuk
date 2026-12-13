/**
 * Seed admin user from .env (ADMIN_EMAIL, ADMIN_PASSWORD).
 * Run: npm run seed:admin
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Missing ADMIN_EMAIL or ADMIN_PASSWORD in .env');
    process.exit(1);
  }

  await connectDB();

  try {
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      existing.password = password;
      existing.role = 'admin';
      await existing.save();
      console.log('Admin user updated:', email);
    } else {
      await User.create({
        email: email.toLowerCase(),
        password,
        role: 'admin',
        name: 'Admin',
      });
      console.log('Admin user created:', email);
    }
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seedAdmin();
