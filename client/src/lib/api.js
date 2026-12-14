const BASE = import.meta.env.VITE_API_URL || '/api';

async function getJson(path, fallback) {
  try {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) return fallback;
    return res.json();
  } catch {
    return fallback;
  }
}

export async function getSite() {
  return getJson('/site', null);
}

export async function getMuses(featured = false) {
  return getJson(featured ? '/muses?featured=true' : '/muses', []);
}

export async function getMuseBySlug(slug) {
  return getJson(`/muses/${slug}`, null);
}

export async function getDisciplines() {
  return getJson('/disciplines', []);
}

export async function getDisciplineBySlug(slug) {
  return getJson(`/disciplines/${slug}`, null);
}

export async function getManifesto() {
  return getJson('/manifesto', null);
}

export async function getContactChannels() {
  return getJson('/contact', []);
}

export async function getFees() {
  const data = await getJson('/fees', []);
  return Array.isArray(data) ? data : [];
}

export function getAuthApi() {
  return BASE;
}

/** Submit a booking request. */
export async function submitBooking(payload) {
  const res = await fetch(`${BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to submit booking');
  }
  return res.json();
}
