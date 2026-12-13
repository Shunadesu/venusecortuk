require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const visitsCtrl = require('./controllers/visits.controller');

const authRoutes        = require('./routes/auth.routes');
const siteRoutes        = require('./routes/site.routes');
const musesRoutes       = require('./routes/muses.routes');
const disciplinesRoutes = require('./routes/disciplines.routes');
const manifestoRoutes   = require('./routes/manifesto.routes');
const contactRoutes     = require('./routes/contact.routes');
const feesRoutes        = require('./routes/fees.routes');
const bookingsRoutes    = require('./routes/bookings.routes');
const subscribersRoutes = require('./routes/subscribers.routes');
const adminRoutes       = require('./routes/admin.routes');
const visitsRoutes      = require('./routes/visits.routes');

const app = express();

app.set('trust proxy', 1);

connectDB();

// Accept all origins (reflect request origin when credentials are used)
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Track visits on all public API routes (non-admin)
// visitsCtrl.trackVisit sends its own response, so we skip next() in that case
app.use(async (req, res, next) => {
  if (
    req.path.startsWith('/api/admin') ||
    req.path.startsWith('/api/visits') ||
    req.path.startsWith('/api/auth') ||
    req.path.startsWith('/api/site') ||
    req.path.startsWith('/api/muses') ||
    req.path.startsWith('/api/disciplines') ||
    req.path.startsWith('/api/manifesto') ||
    req.path.startsWith('/api/contact') ||
    req.path.startsWith('/api/fees') ||
    req.path.startsWith('/api/bookings') ||
    req.path.startsWith('/api/subscribers')
  ) {
    return next();
  }
  try {
    await visitsCtrl.trackVisit(req, res);
    if (res.headersSent) return;
  } catch (_) {}
  next();
});

app.use('/api/auth',        authRoutes);
app.use('/api/site',        siteRoutes);
app.use('/api/muses',       musesRoutes);
app.use('/api/disciplines', disciplinesRoutes);
app.use('/api/manifesto',   manifestoRoutes);
app.use('/api/contact',     contactRoutes);
app.use('/api/fees',        feesRoutes);
app.use('/api/bookings',    bookingsRoutes);
app.use('/api/subscribers', subscribersRoutes);
app.use('/api/admin',       adminRoutes);
app.use('/api/visits',      visitsRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 2802;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
