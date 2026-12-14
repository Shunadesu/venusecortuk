import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getMuseBySlug, getFees } from '@/lib/api';
import { toAbsoluteImageUrl, resolveImageUrl, SITE_URL } from '@/lib/image';
import { useFetch } from '@/hooks/useFetch';
import MuseGalleryLightbox from '@/components/MuseGalleryLightbox';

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
  for (const line of profileBlock.split(/\n/)) {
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

function MuseDetailSkeleton() {
  return (
    <div className="pt-14 min-h-screen bg-cream animate-pulse" aria-busy="true" aria-label="Loading muse">
      {/* Hero */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[3/1] max-h-[70vh] bg-noir/15">
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 space-y-3">
          <div className="h-9 sm:h-12 w-1/2 rounded bg-cream/20" />
          <div className="h-4 w-1/3 rounded bg-cream/10" />
        </div>
      </div>

      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="h-3 w-24 rounded bg-noir/10" />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left column */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-3">
                <div className="h-4 w-2/5 rounded bg-noir/10" />
                <div className="h-3 w-full rounded bg-noir/10" />
                <div className="h-3 w-11/12 rounded bg-noir/10" />
                <div className="h-3 w-4/5 rounded bg-noir/10" />
              </div>

              {/* Profile table */}
              <div className="space-y-4">
                <div className="h-3 w-20 rounded bg-noir/15" />
                <div className="rounded-sm border border-noir/10 overflow-hidden">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-4 px-4 py-3 ${i % 2 === 0 ? 'bg-noir/[0.03]' : ''}`}
                    >
                      <div className="h-3 w-24 rounded bg-noir/10" />
                      <div className="h-3 flex-1 rounded bg-noir/10" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Fees */}
              <div className="space-y-4">
                <div className="h-3 w-16 rounded bg-noir/15" />
                <div className="rounded-sm border border-noir/10 overflow-hidden">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between px-4 py-3 ${i % 2 === 0 ? 'bg-noir/[0.03]' : ''}`}
                    >
                      <div className="h-3 w-28 rounded bg-noir/10" />
                      <div className="h-3 w-16 rounded bg-noir/10" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Perfect date banner */}
              <div className="min-h-[380px] sm:min-h-[420px] rounded-sm bg-noir/15 flex items-center justify-center">
                <div className="w-2/3 space-y-3">
                  <div className="h-5 w-1/2 mx-auto rounded bg-cream/15" />
                  <div className="h-3 w-full rounded bg-cream/10" />
                  <div className="h-3 w-11/12 mx-auto rounded bg-cream/10" />
                  <div className="h-3 w-4/5 mx-auto rounded bg-cream/10" />
                </div>
              </div>
            </div>

            {/* Right sticky column */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 space-y-4">
                <div className="aspect-[3/4] max-h-[75vh] rounded-sm bg-noir/15" />
                <div className="h-11 w-full rounded-sm bg-noir/15" />
                <div className="flex gap-2 pt-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="w-14 h-20 rounded-sm bg-noir/10" />
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function NotFoundMuse() {
  return (
    <div className="pt-14 min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-serif text-4xl text-noir mb-4">Muse not found</h1>
      <p className="text-noir/60 mb-8">This muse is no longer in the House.</p>
      <Link
        to="/muses"
        className="px-6 py-3 border border-noir text-noir font-medium tracking-widest uppercase hover:bg-noir hover:text-cream transition-colors"
      >
        Back to Muses
      </Link>
    </div>
  );
}

export default function MuseDetail() {
  const { slug } = useParams();
  const { data: muse, loading } = useFetch(() => getMuseBySlug(slug), [slug]);
  const { data: feeRows } = useFetch(() => getFees(), [], []);

  if (loading) {
    return <MuseDetailSkeleton />;
  }

  if (!muse) return <NotFoundMuse />;

  const tier = ['sweet', 'premium', 'excellente', 'elite'].includes(muse.tier) ? muse.tier : 'sweet';
  const feesForTier = (Array.isArray(feeRows) ? feeRows : [])
    .filter((r) => r && (r.label || r.durationKey))
    .map((r) => ({ label: r.label || r.durationKey, price: r[tier] ?? 0 }));

  const mainImage = resolveImageUrl(muse.imageUrl) || resolveImageUrl(muse.gallery?.[0]);
  const images = [muse.imageUrl, ...(Array.isArray(muse.gallery) ? muse.gallery : [])]
    .filter(Boolean)
    .map(resolveImageUrl)
    .filter(Boolean);

  const introText =
    muse.intro && muse.intro.trim() ? muse.intro.trim() : parseBio(muse.bio || '').intro;
  const profileRows = getProfileRows(muse);
  const eroticPrefs = Array.isArray(muse.eroticPreferences)
    ? muse.eroticPreferences.filter(Boolean)
    : [];

  const profile = muse.profile && typeof muse.profile === 'object' ? muse.profile : {};
  const taglineParts = [];
  if (profile.hometown) taglineParts.push(profile.hometown);
  if (profile.age) taglineParts.push(profile.age);
  if (muse.disciplines?.length) {
    taglineParts.push(muse.disciplines.map((d) => (d && d.title) || d).join(', '));
  }
  const tagline = taglineParts.length ? taglineParts.join(' | ') : '';

  const baseTitle = muse.name || 'Muse';
  const title = `${baseTitle} — Venusescort`;
  const desc = muse.intro || muse.bio || muse.title || 'A muse of the House.';
  const description = typeof desc === 'string' ? desc.slice(0, 160) : 'A muse of the House.';
  const canonicalUrl = `${SITE_URL.replace(/\/$/, '')}/muses/${muse.slug}`;
  const ogImage = toAbsoluteImageUrl(muse.imageUrl) || toAbsoluteImageUrl(muse.gallery?.[0]);

  return (
    <div className="pt-14 min-h-screen bg-cream">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Venusescort" />
        <meta property="og:type" content="website" />
        {ogImage && <meta property="og:image" content={ogImage} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
      </Helmet>

      {/* Hero: full-width model image */}
      <section className="relative w-full aspect-[16/10] sm:aspect-[3/1] max-h-[70vh] bg-noir">
        {mainImage ? (
          <img
            src={mainImage}
            alt={muse.name}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-cream/30 font-serif text-6xl">
            {muse.name?.charAt(0) ?? '?'}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-cream font-bold uppercase tracking-wide">
            {muse.name}
          </h1>
          {tagline && <p className="mt-1 text-cream/90 text-sm sm:text-base">{tagline}</p>}
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1400px] mx-auto">
          <Link
            to="/muses"
            className="inline-flex items-center gap-1 text-xs tracking-[0.25em] uppercase text-noir/50 hover:text-noir transition-colors"
          >
            ← Muses
          </Link>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-10">
              {muse.title && <p className="font-serif text-lg text-noir/80">{muse.title}</p>}

              {introText && (
                <div className="text-noir/85 leading-relaxed whitespace-pre-line">{introText}</div>
              )}

              {profileRows.length > 0 && (
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-noir mb-4">
                    Profile
                  </h2>
                  <div className="rounded-sm border border-noir/10 overflow-hidden">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-noir/10">
                        {profileRows.map((row, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-noir/[0.03]' : 'bg-cream'}>
                            <td className="px-4 py-3 font-medium text-noir/60 w-[38%] align-top">
                              {row.key}
                            </td>
                            <td className="px-4 py-3 text-noir">{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {eroticPrefs.length > 0 && (
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-noir mb-4">
                    My preferences in erotic experiences
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {eroticPrefs.map((pref, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-sm bg-cream-dark/80 text-noir/90 text-sm border border-noir/10"
                      >
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-noir mb-4">
                  Fees
                </h2>
                {feesForTier.length > 0 && (
                  <p className="text-[11px] text-noir/50 capitalize mb-2">
                    {tier} tier · prices in €
                  </p>
                )}
                {feesForTier.length > 0 ? (
                  <div className="rounded-sm border border-noir/10 overflow-hidden">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-noir/10">
                        <tr className="bg-noir/[0.03]">
                          <td className="px-4 py-3 font-medium text-noir/60 w-[38%] align-top">
                            Duration
                          </td>
                          <td className="px-4 py-3 text-noir text-right">Price</td>
                        </tr>
                        {feesForTier.map((row, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-noir/[0.03]' : 'bg-cream'}>
                            <td className="px-4 py-3 font-medium text-noir/60 w-[38%] align-top">
                              {row.label}
                            </td>
                            <td className="px-4 py-3 text-noir text-right font-semibold tabular-nums">
                              {row.price > 0 ? `${row.price} €` : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="rounded-sm border border-noir/10 overflow-hidden">
                    <p className="px-4 py-6 text-sm text-noir/50 text-center bg-noir/[0.03]">
                      Rates available on request. Contact us for this muse&apos;s fees.
                    </p>
                  </div>
                )}
              </div>

              <section
                className="relative w-full min-h-[380px] sm:min-h-[420px] flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6 rounded-sm overflow-hidden"
                style={{
                  backgroundImage:
                    'url(https://intimate-escort.com/wp-content/uploads/2025/03/JENNY_INTIMATE-7-ZENSIERT_11zon-scaled.webp)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-noir/70" />
                <div className="relative z-10 max-w-2xl mx-auto text-center">
                  <h2 className="text-cream font-semibold text-xl sm:text-2xl tracking-[0.2em] uppercase mb-6 sm:mb-8">
                    My Perfect Date
                  </h2>
                  <blockquote className="relative text-cream text-sm sm:text-base leading-relaxed text-left sm:text-center">
                    <span className="absolute -top-2 -left-1 sm:left-0 text-5xl sm:text-6xl text-cream/40 font-serif leading-none select-none">
                      "
                    </span>
                    <span className="absolute -bottom-4 -right-1 sm:right-0 text-5xl sm:text-6xl text-cream/40 font-serif leading-none select-none">
                      "
                    </span>
                    <p className="px-6 sm:px-8 py-2">
                      My perfect escort date is fun, with very good sex, and you are a well-groomed,
                      attractive gentleman—we make it an unforgettable time together. It matters to me
                      that we both feel comfortable in the setting and that everything stays relaxed.
                      I am versatile: confident and open, but I can also be a quiet, sweet companion.
                      Getting to know each other in a nice bar or restaurant, with a few drinks and
                      intimate conversation (perhaps a little teaser of what’s to come) is something
                      I love. In the end, I want us both to leave the date fulfilled. Keep it simple
                      and spicy!
                    </p>
                  </blockquote>
                </div>
              </section>

              {!introText && profileRows.length === 0 && eroticPrefs.length === 0 && muse.bio && (
                <div className="text-noir/80 leading-relaxed whitespace-pre-line">{muse.bio}</div>
              )}
            </div>

            <aside className="lg:col-span-5">
              <MuseGalleryLightbox
                mainImage={mainImage}
                images={images}
                museName={muse.name}
                tagline={tagline}
                muse={{ id: muse._id, name: muse.name }}
                feesForTier={feesForTier}
              />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
