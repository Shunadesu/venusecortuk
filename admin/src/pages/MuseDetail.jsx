import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import api from '../api/axios';

import PageHeader from '../components/ui/PageHeader';
import { resolveImageUrl } from '../components/ImageUploader';
import Badge from '../components/ui/Badge';

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'photos', label: 'Photos' },
  { id: 'fees', label: 'Fees' },
  { id: 'souvenirs', label: 'Souvenirs' },
  { id: 'interview', label: 'Interview' },
];

function getImageSrc(url) {
  return resolveImageUrl(url);
}

const PROFILE_LABELS = {
  hometown: 'Hometown',
  availableIn: 'Available in',
  age: 'Age',
  occupation: 'Occupation',
  height: 'Height',
  measurements: 'Measurements',
  braSize: 'Bra size',
  shoeSize: 'Shoe size',
  wardrobe: 'Wardrobe',
  nationality: 'Nationality',
  languages: 'Languages',
  interests: 'Interests',
  hobbiesSports: 'Hobbys/Sports',
  drinks: 'Drinks',
  cuisine: 'Cuisine',
  music: 'Music',
  perfume: 'Perfume',
  tattoos: 'Tattoos',
  piercings: 'Piercings',
  smoker: 'Smoker',
  eyecolour: 'Eyecolour',
};

/** Build profile rows from structured muse.profile or parse from bio. */
function getProfileRows(muse) {
  const profile = muse.profile && typeof muse.profile === 'object' ? muse.profile : {};
  const rows = [];
  for (const [key, value] of Object.entries(profile)) {
    if (value && String(value).trim()) {
      rows.push({ key: PROFILE_LABELS[key] || key, value: String(value).trim() });
    }
  }
  if (rows.length > 0) return rows;
  return parseBio(muse.bio || '').profileRows;
}

/** Parse bio: intro (before PROFILE) and key-value pairs (after PROFILE). */
function parseBio(bio) {
  if (!bio || !bio.trim()) return { intro: '', profileRows: [] };
  const normalized = bio.trim();
  const profileIndex = normalized.toUpperCase().indexOf('PROFILE');
  let intro = normalized;
  let profileBlock = '';
  if (profileIndex >= 0) {
    intro = normalized.slice(0, profileIndex).trim();
    profileBlock = normalized.slice(profileIndex + 7).trim();
  }
  const profileRows = [];
  const lines = profileBlock.split(/\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx > 0 && colonIdx < trimmed.length - 1) {
      const key = trimmed.slice(0, colonIdx).trim();
      const value = trimmed.slice(colonIdx + 1).trim();
      if (key && value) profileRows.push({ key, value });
    }
  }
  return { intro, profileRows };
}

export default function MuseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [muse, setMuse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError('Missing slug');
      return;
    }
    setLoading(true);
    setError(null);
    api
      .get(`/muses/${slug}`)
      .then((res) => setMuse(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load profile'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh] text-gray-500">
        Loading...
      </div>
    );
  }
  if (error || !muse) {
    return (
      <div className="space-y-4">
        <p className="text-red-400">{error || 'Muse not found.'}</p>
        <Link
          to="/muses"
          className="inline-flex items-center gap-2 text-gray-700 hover:underline"
        >
          <HiOutlineArrowLeft /> Back to list
        </Link>
      </div>
    );
  }

  const mainImage = getImageSrc(muse.imageUrl) || getImageSrc(muse.gallery?.[0]);
  const gallery = (muse.gallery || []).map((u) => getImageSrc(u)).filter(Boolean);
  if (muse.imageUrl && !gallery.includes(getImageSrc(muse.imageUrl))) {
    gallery.unshift(getImageSrc(muse.imageUrl));
  }
  const introText = muse.intro && muse.intro.trim() ? muse.intro.trim() : parseBio(muse.bio || '').intro;
  const profileRows = getProfileRows(muse);
  const eroticPrefs = Array.isArray(muse.eroticPreferences) ? muse.eroticPreferences.filter(Boolean) : [];
  const profile = muse.profile && typeof muse.profile === 'object' ? muse.profile : {};
  const taglineParts = [];
  if (profile.hometown) taglineParts.push(profile.hometown);
  if (profile.age) taglineParts.push(profile.age);
  if (muse.disciplines?.length) taglineParts.push(muse.disciplines.map((d) => d.title).join(', '));
  const tagline = taglineParts.length ? taglineParts.join(' | ') : '';

  return (
    <div className="min-h-screen bg-white">
      {/* Header bar */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <button
            type="button"
            onClick={() => navigate('/muses')}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 text-sm font-medium"
          >
            <HiOutlineArrowLeft className="w-4 h-4" /> Back
          </button>
          <a
            href="#book"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-700 text-white text-sm font-semibold hover:bg-amber-800 transition-colors"
          >
            BOOK
            <span aria-hidden>→</span>
          </a>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader
          eyebrow="Muse preview"
          title={muse.name}
          description={tagline || 'Public profile preview, exactly as visitors see it.'}
          actions={
            <Link
              to={`/muses/edit/${muse._id}`}
              className="rounded-lg bg-noir px-4 py-2 text-sm font-medium text-cream-50 hover:bg-noir-light"
            >
              Edit Muse
            </Link>
          }
        />
        {/* Tabs */}
        <nav className="flex flex-wrap gap-6 border-b border-gray-200 mb-8" aria-label="Content">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`pb-3 text-sm font-medium tracking-wide uppercase border-b-2 transition-colors ${
                activeTab === t.id
                  ? 'border-amber-700 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* Two columns: content + image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-700 mb-1">
                High class escort model
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 tracking-tight uppercase">
                {muse.name}
              </h1>
              <div className="mt-3 flex flex-wrap gap-2">
                {muse.tier && <Badge tone="gold" className="capitalize">{muse.tier}</Badge>}
                <Badge tone={muse.visible === false ? 'neutral' : 'green'}>
                  {muse.visible === false ? 'Hidden' : 'Visible'}
                </Badge>
                {muse.featured && <Badge tone="amber">Featured</Badge>}
              </div>
            </div>

            {activeTab === 'profile' && (
              <>
                {introText && (
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {introText}
                  </div>
                )}

                {profileRows.length > 0 && (
                  <section>
                    <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-gray-900 mb-3">
                      Profile
                    </h2>
                    <div className="rounded-xl border border-gray-200 overflow-hidden">
                      <table className="w-full text-sm">
                        <tbody className="divide-y divide-gray-100">
                          {profileRows.map((row, i) => (
                            <tr
                              key={i}
                              className={i % 2 === 0 ? 'bg-gray-50/80' : 'bg-white'}
                            >
                              <td className="px-4 py-3 font-medium text-gray-500 w-[40%] align-top">
                                {row.key}
                              </td>
                              <td className="px-4 py-3 text-gray-900">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {eroticPrefs.length > 0 && (
                  <section>
                    <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-gray-900 mb-3">
                      My preferences in erotic experiences
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {eroticPrefs.map((pref, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 text-sm border border-amber-200/60"
                        >
                          {pref}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {!introText && profileRows.length === 0 && eroticPrefs.length === 0 && (
                  <p className="text-gray-500 italic">No profile content yet.</p>
                )}
              </>
            )}

            {activeTab === 'photos' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {gallery.length > 0 ? (
                  gallery.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${muse.name} ${i + 1}`}
                      className="w-full aspect-[3/4] object-cover rounded-xl border border-gray-200"
                    />
                  ))
                ) : (
                  <p className="text-gray-500 col-span-full py-8">No photos yet.</p>
                )}
              </div>
            )}

            {activeTab === 'fees' && (
              <p className="text-gray-500 italic py-4">Fees section is being updated.</p>
            )}
            {activeTab === 'souvenirs' && (
              <p className="text-gray-500 italic py-4">Souvenirs section is being updated.</p>
            )}
            {activeTab === 'interview' && (
              <p className="text-gray-500 italic py-4">Interview section is being updated.</p>
            )}
          </div>

          {/* Right: sticky image + CTA */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-4">
              <div className="relative aspect-[3/4] max-h-[75vh] rounded-xl overflow-hidden bg-gray-100 shadow-lg">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={muse.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-serif text-4xl">
                    {muse.name?.charAt(0) || '?'}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 pt-16">
                  <p className="text-white font-serif font-bold text-2xl uppercase tracking-wide drop-shadow">
                    {muse.name}
                  </p>
                  {tagline && (
                    <p className="text-white/90 text-sm mt-1">{tagline}</p>
                  )}
                </div>
              </div>
              <a
                href="#book"
                className="block w-full text-center py-3.5 rounded-xl bg-amber-700 text-white font-semibold hover:bg-amber-800 transition-colors"
              >
                BOOK →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
