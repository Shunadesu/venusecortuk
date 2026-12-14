import emailjs from '@emailjs/browser';

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID_BOOKING = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_BOOKING;

/**
 * Send booking notification email via EmailJS.
 * Silently skips when the EmailJS env vars are not configured.
 */
export async function sendBookingEmail(bookingData) {
  if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID_BOOKING) {
    console.warn('[EmailJS] Environment variables not configured. Skipping email.');
    return;
  }

  const templateParams = {
    muse_name: bookingData.museName || '',
    duration: bookingData.durationLabel || '',
    date: bookingData.date || '',
    time: bookingData.time || '',
    price: bookingData.price ? `${bookingData.price} €` : 'TBD',
    first_name: bookingData.firstName || '',
    last_name: bookingData.lastName || '',
    email: bookingData.email || '',
    phone: bookingData.phone || '—',
    preferred_contact: bookingData.preferredContact || 'email',
    submitted_at: new Date().toLocaleString('en-GB', {
      dateStyle: 'full',
      timeStyle: 'short',
    }),
  };

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID_BOOKING, templateParams, {
      publicKey: PUBLIC_KEY,
    });
  } catch (err) {
    console.error('[EmailJS] Failed to send booking email:', err);
  }
}
