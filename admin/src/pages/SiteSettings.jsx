import { useEffect, useState } from 'react';
import { HiOutlineSave } from 'react-icons/hi';
import api from '../api/axios';

const CONNECT_LINKS = [
  { key: 'instagramUrl', label: 'Instagram', placeholder: 'https://instagram.com/...' },
  { key: 'facebookUrl', label: 'Facebook', placeholder: 'https://facebook.com/...' },
  { key: 'whatsappUrl', label: 'WhatsApp', placeholder: 'https://wa.me/... or phone number' },
  { key: 'telegramUrl', label: 'Telegram', placeholder: 'https://t.me/...' },
  { key: 'emailUrl', label: 'Email', placeholder: 'mailto:contact@example.com or email' },
];

export default function SiteSettings() {
  const [form, setForm] = useState({
    brandName: '',
    slogan: '',
    heroImageUrl: '',
    instagramUrl: '',
    facebookUrl: '',
    whatsappUrl: '',
    telegramUrl: '',
    emailUrl: '',
    termsText: '',
    contactIntro: '',
    agencyHours: '',
    contactAccordions: [{ title: '', body: '' }, { title: '', body: '' }],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .get('/admin/site')
      .then(({ data }) => {
        const acc = Array.isArray(data.contactAccordions) && data.contactAccordions.length
          ? data.contactAccordions
          : [{ title: '', body: '' }, { title: '', body: '' }];
        setForm({
          brandName: data.brandName ?? '',
          slogan: data.slogan ?? '',
          heroImageUrl: data.heroImageUrl ?? '',
          instagramUrl: data.instagramUrl ?? '',
          facebookUrl: data.facebookUrl ?? '',
          whatsappUrl: data.whatsappUrl ?? '',
          telegramUrl: data.telegramUrl ?? '',
          emailUrl: data.emailUrl ?? '',
          termsText: data.termsText ?? '',
          contactIntro: data.contactIntro ?? '',
          agencyHours: data.agencyHours ?? '',
          contactAccordions: [acc[0] || { title: '', body: '' }, acc[1] || { title: '', body: '' }],
        });
      })
      .catch(() => setMessage('Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const payload = { ...form };
      payload.contactAccordions = form.contactAccordions.filter((a) => a.title || a.body);
      await api.put('/admin/site', payload);
      setMessage('Saved successfully');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const updateAccordion = (i, field, value) => {
    setForm((f) => {
      const next = [...(f.contactAccordions || [])];
      next[i] = { ...(next[i] || {}), [field]: value };
      return { ...f, contactAccordions: next };
    });
  };

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Site Settings
      </h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
        {message && (
          <p className={`text-sm ${message.includes('Saved') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}

        {/* General */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
            General
          </h2>
          {['brandName', 'slogan', 'heroImageUrl'].map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                type={key.includes('Url') ? 'url' : 'text'}
                value={form[key]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-gray-400"
              />
            </div>
          ))}
        </div>

        {/* Connect Links */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
            Connect Links
          </h2>
          <p className="text-sm text-gray-500">
            Add links to show connect icons in the footer. Leave empty if not used.
          </p>
          {CONNECT_LINKS.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input
                type={key === 'emailUrl' || key === 'whatsappUrl' ? 'text' : 'url'}
                value={form[key]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-gray-400"
              />
              {key === 'emailUrl' && (
                <p className="text-xs text-gray-500 mt-1">
                  Enter email (e.g. contact@site.com) or mailto:contact@site.com
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Contact page */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
            Contact page (Information / Contact)
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact intro (left column)</label>
            <textarea
              value={form.contactIntro}
              onChange={(e) => setForm((f) => ({ ...f, contactIntro: e.target.value }))}
              placeholder="Intro text for Contact page, left column..."
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Agency hours</label>
            <textarea
              value={form.agencyHours}
              onChange={(e) => setForm((f) => ({ ...f, agencyHours: e.target.value }))}
              placeholder="Mon–Fri: 10:00 – 20:00\nSat: 12:00 – 18:00"
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Accordions (e.g. Order formula, Payment options)</label>
            {(form.contactAccordions || []).map((acc, i) => (
              <div key={i} className="mb-4 p-4 rounded-lg border border-gray-200 bg-gray-50/50 space-y-2">
                <input
                  value={acc.title ?? ''}
                  onChange={(e) => updateAccordion(i, 'title', e.target.value)}
                  placeholder={`Accordion ${i + 1} title`}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                />
                <textarea
                  value={acc.body ?? ''}
                  onChange={(e) => updateAccordion(i, 'body', e.target.value)}
                  placeholder={`Accordion ${i + 1} body`}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Terms */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
            Terms
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Terms text</label>
            <textarea
              value={form.termsText}
              onChange={(e) => setForm((f) => ({ ...f, termsText: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-gray-400"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50"
        >
          <HiOutlineSave className="w-5 h-5" /> Save
        </button>
      </form>
    </div>
  );
}
