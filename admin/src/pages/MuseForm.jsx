import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import api from '../api/axios';

const DISCIPLINE_ORDER = ['kink', 'somatics', 'femme'];

const PROFILE_KEYS = [
  { key: 'hometown', label: 'Hometown' },
  { key: 'availableIn', label: 'Available in' },
  { key: 'age', label: 'Age' },
  { key: 'occupation', label: 'Occupation' },
  { key: 'height', label: 'Height' },
  { key: 'measurements', label: 'Measurements' },
  { key: 'braSize', label: 'Bra size' },
  { key: 'shoeSize', label: 'Shoe size' },
  { key: 'wardrobe', label: 'Wardrobe' },
  { key: 'nationality', label: 'Nationality' },
  { key: 'languages', label: 'Languages' },
  { key: 'interests', label: 'Interests' },
  { key: 'hobbiesSports', label: 'Hobbys/Sports' },
  { key: 'drinks', label: 'Drinks' },
  { key: 'cuisine', label: 'Cuisine' },
  { key: 'music', label: 'Music' },
  { key: 'perfume', label: 'Perfume' },
  { key: 'tattoos', label: 'Tattoos' },
  { key: 'piercings', label: 'Piercings' },
  { key: 'smoker', label: 'Smoker' },
  { key: 'eyecolour', label: 'Eyecolour' },
];

const emptyProfile = () =>
  Object.fromEntries(PROFILE_KEYS.map(({ key }) => [key, '']));

const TIER_OPTIONS = [
  { value: 'sweet', label: 'Sweet High Class Escort' },
  { value: 'premium', label: 'Premium High Class Escort' },
  { value: 'excellente', label: 'Excellente High Class Escort' },
  { value: 'elite', label: 'Elite High Class Escort (Signing Models, influencers)' },
];

const initialForm = {
  name: '',
  slug: '',
  title: '',
  tier: 'sweet',
  intro: '',
  profile: emptyProfile(),
  eroticPreferences: [],
  bio: '',
  imageUrl: '',
  imageFiles: [],
  disciplines: [],
  featured: false,
  order: 0,
};

export default function MuseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id || id === 'new';
  const [form, setForm] = useState(initialForm);
  const [disciplines, setDisciplines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const uploadsBase = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '')
    : '';

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [discRes, museRes] = await Promise.all([
          api.get('/admin/disciplines'),
          isNew ? Promise.resolve({ data: null }) : api.get('/admin/muses').then((r) => {
            const m = (r.data ?? []).find((x) => x._id === id);
            return { data: m ?? null };
          }),
        ]);
        const disc = discRes.data ?? [];
        setDisciplines(
          disc.sort((a, b) => DISCIPLINE_ORDER.indexOf(a.slug) - DISCIPLINE_ORDER.indexOf(b.slug))
        );
        if (!isNew && museRes.data) {
          const m = museRes.data;
          const profile = { ...emptyProfile(), ...(m.profile && typeof m.profile === 'object' ? m.profile : {}) };
          setForm({
            name: m.name ?? '',
            slug: m.slug ?? '',
            title: m.title ?? '',
            tier: ['sweet', 'premium', 'excellente', 'elite'].includes(m.tier) ? m.tier : 'sweet',
            intro: m.intro ?? '',
            profile,
            eroticPreferences: Array.isArray(m.eroticPreferences) ? m.eroticPreferences : [],
            bio: m.bio ?? '',
            imageUrl: m.imageUrl ?? '',
            imageFiles: [],
            disciplines: (m.disciplines ?? []).map((d) => (typeof d === 'object' ? d._id : d)),
            featured: !!m.featured,
            order: m.order ?? 0,
          });
        } else if (isNew) {
          const listRes = await api.get('/admin/muses');
          const list = listRes.data ?? [];
          setForm((f) => ({ ...f, order: list.length }));
        }
      } catch {
        setMessage('Failed to load data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isNew]);

  const toggleDiscipline = (discId) => {
    setForm((f) => ({
      ...f,
      disciplines: f.disciplines.includes(discId)
        ? f.disciplines.filter((x) => x !== discId)
        : [...f.disciplines, discId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const hasFiles = Array.isArray(form.imageFiles) && form.imageFiles.length > 0;
      if (hasFiles) {
        const fd = new FormData();
        fd.append('name', form.name);
        fd.append('slug', form.slug);
        fd.append('title', form.title);
        fd.append('tier', form.tier);
        fd.append('intro', form.intro);
        fd.append('profile', JSON.stringify(form.profile));
        fd.append('eroticPreferences', JSON.stringify(form.eroticPreferences));
        fd.append('bio', form.bio);
        fd.append('disciplines', JSON.stringify(form.disciplines));
        fd.append('featured', form.featured);
        fd.append('order', form.order);
        form.imageFiles.forEach((file) => fd.append('images', file));
        if (form.imageUrl) fd.append('imageUrl', form.imageUrl);

        if (isNew) {
          await api.post('/admin/muses', fd);
          setMessage('Muse created.');
        } else {
          await api.put(`/admin/muses/${id}`, fd);
          setMessage('Muse updated.');
        }
      } else {
        const payload = { ...form, imageFiles: undefined };
        if (isNew) {
          await api.post('/admin/muses', payload);
          setMessage('Muse created.');
        } else {
          await api.put(`/admin/muses/${id}`, payload);
          setMessage('Muse updated.');
        }
      }
      setTimeout(() => navigate('/muses'), 800);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-gray-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link
          to="/muses"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm"
        >
          <HiOutlineArrowLeft /> Back to list
        </Link>
      </div>

      <h1 className="text-2xl font-semibold text-gray-900 tracking-[0.16em] uppercase mb-6">
        {isNew ? 'Add new Muse' : 'Edit Muse'}
      </h1>

      {message && (
        <p className={`text-sm mb-4 ${message.includes('failed') ? 'text-red-600' : 'text-gray-600'}`}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
          <input
            placeholder="Muse name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
          <input
            placeholder="jennifer-munich (used in URL)"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            placeholder="E.g.: Excellent Escort Model Jennifer"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pricing tier</label>
          <select
            value={form.tier}
            onChange={(e) => setForm((f) => ({ ...f, tier: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
          >
            {TIER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Fees are taken from the shared price table for this tier.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Images</label>
          <p className="text-xs text-gray-500 mb-2">
            Choose one or more images for the muse. The first image will be used as the main image.
          </p>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                imageFiles: Array.from(e.target.files ?? []),
              }))
            }
            className="w-full text-sm text-gray-600 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-gray-200 file:text-gray-800"
          />
          <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">Or Image URL (optional)</label>
          <input
            placeholder="/uploads/xxx.jpg or full URL"
            value={form.imageUrl}
            onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm"
          />
          {form.imageUrl && (
            <img
              src={
                form.imageUrl.startsWith('/')
                  ? `${uploadsBase}${form.imageUrl}`
                  : form.imageUrl
              }
              alt="Preview"
              className="mt-2 h-32 object-cover rounded border border-gray-200"
              onError={(e) => (e.target.style.display = 'none')}
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Intro (short introduction)</label>
          <textarea
            placeholder="Hey, I'm Jennifer! I'm a passionate..."
            value={form.intro}
            onChange={(e) => setForm((f) => ({ ...f, intro: e.target.value }))}
            rows={5}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 resize-y"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Profile (profile details)</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROFILE_KEYS.map(({ key, label }) => (
              <div key={key}>
                <label className="block text-xs text-gray-500 mb-0.5">{label}</label>
                <input
                  value={form.profile[key] ?? ''}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      profile: { ...f.profile, [key]: e.target.value },
                    }))
                  }
                  placeholder={label}
                  className="w-full px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">My preferences in erotic experiences</label>
          <p className="text-xs text-gray-500 mb-2">One per line (e.g.: GFE, Cunnilingus, Role play)</p>
          <textarea
            placeholder={'Club visits (by arrangement)\nCOB\nCOF\nDates with couples\n...'}
            value={(form.eroticPreferences || []).join('\n')}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                eroticPreferences: e.target.value
                  .split(/\n/)
                  .map((s) => s.trim())
                  .filter(Boolean),
              }))
            }
            rows={8}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio (optional – free text, used when not using Intro/Profile above)</label>
          <textarea
            placeholder="Optional if Intro, Profile and Erotic preferences are filled."
            value={form.bio}
            onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 resize-y"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Disciplines (shown on Home & Muses page)
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Choose at least 1 discipline so the muse appears in the corresponding tab.
          </p>
          <div className="flex flex-wrap gap-3">
            {disciplines.map((d) => (
              <label
                key={d._id}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={form.disciplines.includes(d._id)}
                  onChange={() => toggleDiscipline(d._id)}
                />
                <span className="font-medium text-gray-900">{d.title?.toUpperCase() ?? d.slug}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            />
            Featured
          </label>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <input
              type="number"
              min={0}
              value={form.order}
              onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))}
              className="w-24 px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Link
            to="/muses"
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}
