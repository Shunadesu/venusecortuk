import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Field, { Checkbox, Select, Textarea } from '../components/ui/Field';
import ImageUploader, { existingItem, fileItem } from '../components/ImageUploader';
import { toast } from '../components/ui/Toast';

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

const emptyProfile = () => Object.fromEntries(PROFILE_KEYS.map(({ key }) => [key, '']));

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
  imageFiles: [],
  disciplines: [],
  featured: false,
  visible: true,
  order: 0,
};

export default function MuseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id || id === 'new';
  const [form, setForm] = useState(initialForm);
  const [imageItems, setImageItems] = useState([]);
  const [mainImageId, setMainImageId] = useState(null);
  const [disciplines, setDisciplines] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const originalImages = useMemo(() => imageItems.filter((it) => it.type === 'existing').map((it) => it.url), [imageItems]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const discRes = await api.get('/admin/disciplines');
        const disc = discRes.data ?? [];
        setDisciplines(
          [...disc].sort((a, b) => DISCIPLINE_ORDER.indexOf(a.slug) - DISCIPLINE_ORDER.indexOf(b.slug))
        );

        let muse = null;
        if (!isNew) {
          const listRes = await api.get('/admin/muses');
          muse = (listRes.data ?? []).find((x) => x._id === id) ?? null;
        }

        if (muse) {
          const profile = { ...emptyProfile(), ...(muse.profile && typeof muse.profile === 'object' ? muse.profile : {}) };
          setForm({
            name: muse.name ?? '',
            slug: muse.slug ?? '',
            title: muse.title ?? '',
            tier: ['sweet', 'premium', 'excellente', 'elite'].includes(muse.tier) ? muse.tier : 'sweet',
            intro: muse.intro ?? '',
            profile,
            eroticPreferences: Array.isArray(muse.eroticPreferences) ? muse.eroticPreferences : [],
            bio: muse.bio ?? '',
            imageFiles: [],
            disciplines: (muse.disciplines ?? []).map((d) => (typeof d === 'object' ? d._id : d)),
            featured: !!muse.featured,
            visible: muse.visible !== false,
            order: muse.order ?? 0,
          });
          const urls = [muse.imageUrl, ...(Array.isArray(muse.gallery) ? muse.gallery : [])].filter(Boolean);
          const unique = [...new Set(urls)];
          const items = unique.map(existingItem);
          setImageItems(items);
          setMainImageId(items[0]?.id ?? null);
        } else if (isNew) {
          const listRes = await api.get('/admin/muses');
          setForm((f) => ({ ...f, order: (listRes.data ?? []).length }));
        }
      } catch {
        setError('Failed to load data.');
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

  const handleImagesChange = (next) => {
    const nextUrls = new Set(next.filter((it) => it.type === 'existing').map((it) => it.url));
    const removed = originalImages.filter((url) => !nextUrls.has(url));
    setRemovedImages((prev) => [...new Set([...prev, ...removed])]);
    setImageItems(next);
  };

  const orderedImages = useMemo(() => {
    const main = imageItems.find((it) => it.id === mainImageId);
    return main ? [main, ...imageItems.filter((it) => it.id !== mainImageId)] : imageItems;
  }, [imageItems, mainImageId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const fileItems = orderedImages.filter((it) => it.type === 'file');
      const existingUrls = orderedImages.filter((it) => it.type === 'existing').map((it) => it.url);
      const mainImageUrl = existingUrls[0] ?? '';
      const galleryUrls = existingUrls.slice(1);

      const payload = {
        name: form.name,
        slug: form.slug,
        title: form.title,
        tier: form.tier,
        intro: form.intro,
        profile: JSON.stringify(form.profile),
        eroticPreferences: JSON.stringify(form.eroticPreferences),
        bio: form.bio,
        disciplines: JSON.stringify(form.disciplines),
        featured: form.featured,
        visible: form.visible,
        order: form.order,
      };

      if (fileItems.length) {
        const fd = new FormData();
        Object.entries(payload).forEach(([key, value]) => fd.append(key, value));
        if (mainImageUrl) fd.append('imageUrl', mainImageUrl);
        fd.append('gallery', JSON.stringify(galleryUrls));
        fileItems.forEach((it) => fd.append('images', it.file));
        if (isNew) await api.post('/admin/muses', fd);
        else await api.put(`/admin/muses/${id}`, fd);
      } else {
        const body = { ...payload, imageUrl: mainImageUrl, gallery: galleryUrls };
        if (isNew) await api.post('/admin/muses', body);
        else await api.put(`/admin/muses/${id}`, body);
      }

      // Remove files that were detached from this muse
      await Promise.all(
        removedImages
          .filter((url) => url.startsWith('/uploads/'))
          .map((url) => api.delete(`/admin/uploads/${url.split('/').pop()}`).catch(() => null))
      );

      toast(isNew ? 'Muse created.' : 'Muse updated.');
      navigate('/muses');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed.');
      toast(err.response?.data?.message || 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-cream-200" />
        <div className="h-64 animate-pulse rounded-xl bg-cream-200/70" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <Link to="/muses" className="mb-4 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink">
        <HiOutlineArrowLeft /> Back to Muses
      </Link>

      <PageHeader
        eyebrow="Muse"
        title={isNew ? 'Add new Muse' : 'Edit Muse'}
        description="Everything the House shows about this Muse, in one place."
      />

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader title="Basics" subtitle="Name, URL and pricing tier." />
          <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Name *"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Muse name"
              required
            />
            <Field
              label="Slug"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              placeholder="jennifer-munich (used in URL)"
              hint="Lowercase, no spaces."
            />
            <Field
              label="Title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="E.g.: Excellent Escort Model Jennifer"
              className="sm:col-span-2"
            />
            <Select
              label="Pricing tier"
              value={form.tier}
              onChange={(e) => setForm((f) => ({ ...f, tier: e.target.value }))}
              hint="Fees come from the shared price table for this tier."
            >
              {TIER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
            <Field
              label="Order"
              type="number"
              min={0}
              value={form.order}
              onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))}
            />
            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <Checkbox
                label="Featured"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              />
              <Checkbox
                label="Visible on site"
                checked={form.visible}
                onChange={(e) => setForm((f) => ({ ...f, visible: e.target.checked }))}
              />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Images"
            subtitle="Upload from your computer, drag and drop, or link to an existing image. The main image is shown first."
          />
          <CardBody>
            <ImageUploader
              items={imageItems}
              onChange={handleImagesChange}
              mainId={mainImageId}
              onMainChange={setMainImageId}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Content" subtitle="Introduction and erotic preferences shown on the profile." />
          <CardBody className="space-y-4">
            <Textarea
              label="Intro (short introduction)"
              value={form.intro}
              onChange={(e) => setForm((f) => ({ ...f, intro: e.target.value }))}
              rows={5}
              placeholder="Hey, I'm Jennifer! I'm a passionate..."
            />
            <Textarea
              label="My preferences in erotic experiences"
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
              rows={6}
              hint="One per line (e.g.: GFE, Cunnilingus, Role play)."
              placeholder={'Club visits (by arrangement)\nCOB\nCOF\nDates with couples'}
            />
            <Textarea
              label="Bio (optional free text)"
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              rows={4}
              hint="Used when Intro / Profile are not filled."
              placeholder="Optional if Intro, Profile and Erotic preferences are filled."
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Profile details" subtitle="Structured facts shown in the profile table." />
          <CardBody className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {PROFILE_KEYS.map(({ key, label }) => (
              <Field
                key={key}
                label={label}
                value={form.profile[key] ?? ''}
                onChange={(e) =>
                  setForm((f) => ({ ...f, profile: { ...f.profile, [key]: e.target.value } }))
                }
                placeholder={label}
              />
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Disciplines" subtitle="Choose at least one so the Muse appears in the right tab." />
          <CardBody>
            <div className="flex flex-wrap gap-2">
              {disciplines.map((d) => {
                const checked = form.disciplines.includes(d._id);
                return (
                  <label
                    key={d._id}
                    className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                      checked
                        ? 'border-warm-gold bg-warm-gold/15 text-warm-brown'
                        : 'border-ink-line bg-white text-ink-soft hover:border-ink-muted/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() => toggleDiscipline(d._id)}
                    />
                    {d.title?.toUpperCase() ?? d.slug}
                  </label>
                );
              })}
            </div>
          </CardBody>
        </Card>

        <div className="sticky bottom-4 flex items-center justify-end gap-3 rounded-xl border border-ink-line bg-white/95 px-4 py-3 shadow-float backdrop-blur">
          <Link to="/muses" className="text-sm text-ink-muted hover:text-ink">
            Cancel
          </Link>
          <Button type="submit" disabled={saving} size="lg">
            {saving ? 'Saving...' : isNew ? 'Create Muse' : 'Save changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
