import { useEffect, useState } from 'react';
import { HiOutlineSave, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import Field, { Textarea } from '../components/ui/Field';
import { toast } from '../components/ui/Toast';

const CONNECT_LINKS = [
  { key: 'instagramUrl', label: 'Instagram', placeholder: 'https://instagram.com/...' },
  { key: 'facebookUrl', label: 'Facebook', placeholder: 'https://facebook.com/...' },
  { key: 'whatsappUrl', label: 'WhatsApp', placeholder: 'https://wa.me/... or phone number' },
  { key: 'telegramUrl', label: 'Telegram', placeholder: 'https://t.me/...' },
  { key: 'emailUrl', label: 'Email', placeholder: 'mailto:contact@example.com or email' },
];

const EMPTY_ACCORDION = { title: '', body: '' };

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
    contactAccordions: [EMPTY_ACCORDION, EMPTY_ACCORDION],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get('/admin/site')
      .then(({ data }) => {
        const acc =
          Array.isArray(data.contactAccordions) && data.contactAccordions.length
            ? data.contactAccordions
            : [EMPTY_ACCORDION, EMPTY_ACCORDION];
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
          contactAccordions: acc,
        });
      })
      .catch(() => toast('Failed to load site settings', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      payload.contactAccordions = form.contactAccordions.filter((a) => a.title || a.body);
      await api.put('/admin/site', payload);
      toast('Site settings saved.');
    } catch (err) {
      toast(err.response?.data?.message || 'Save failed', 'error');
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

  const addAccordion = () => setForm((f) => ({ ...f, contactAccordions: [...f.contactAccordions, EMPTY_ACCORDION] }));
  const removeAccordion = (i) =>
    setForm((f) => ({ ...f, contactAccordions: f.contactAccordions.filter((_, j) => j !== i) }));

  return (
    <div className="max-w-3xl">
      <PageHeader
        eyebrow="System"
        title="Site Settings"
        description="Brand, connect links, contact page content and terms."
      />

      {loading ? (
        <div className="h-96 animate-pulse rounded-xl bg-cream-200/70" />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader title="General" subtitle="Brand name, slogan and hero image." />
            <CardBody className="space-y-4">
              <Field
                label="Brand name"
                value={form.brandName}
                onChange={(e) => setForm((f) => ({ ...f, brandName: e.target.value }))}
              />
              <Field
                label="Slogan"
                value={form.slogan}
                onChange={(e) => setForm((f) => ({ ...f, slogan: e.target.value }))}
              />
              <Field
                label="Hero image URL"
                value={form.heroImageUrl}
                onChange={(e) => setForm((f) => ({ ...f, heroImageUrl: e.target.value }))}
                placeholder="https://... or /uploads/..."
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Connect links" subtitle="Icons shown in the footer. Leave empty if not used." />
            <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CONNECT_LINKS.map(({ key, label, placeholder }) => (
                <Field
                  key={key}
                  label={label}
                  type={key === 'emailUrl' || key === 'whatsappUrl' ? 'text' : 'url'}
                  value={form[key]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  placeholder={placeholder}
                  hint={key === 'emailUrl' ? 'Email or mailto:contact@site.com' : undefined}
                />
              ))}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Contact page" subtitle="Information column and accordions." />
            <CardBody className="space-y-4">
              <Textarea
                label="Contact intro (left column)"
                value={form.contactIntro}
                onChange={(e) => setForm((f) => ({ ...f, contactIntro: e.target.value }))}
                rows={4}
                placeholder="Intro text for the Contact page..."
              />
              <Textarea
                label="Agency hours"
                value={form.agencyHours}
                onChange={(e) => setForm((f) => ({ ...f, agencyHours: e.target.value }))}
                rows={3}
                placeholder={'Mon–Fri: 10:00 – 20:00\nSat: 12:00 – 18:00'}
              />
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">
                    Accordions (e.g. Order formula, Payment options)
                  </p>
                  <Button type="button" variant="outline" size="sm" onClick={addAccordion}>
                    <HiOutlinePlus className="h-3.5 w-3.5" /> Add
                  </Button>
                </div>
                <div className="space-y-3">
                  {form.contactAccordions.map((acc, i) => (
                    <div key={i} className="rounded-lg border border-ink-line bg-cream-50 p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs text-ink-muted">Accordion {i + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeAccordion(i)}
                          className="rounded p-1 text-red-600 hover:bg-red-50"
                          title="Remove"
                        >
                          <HiOutlineTrash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <Field
                        value={acc.title ?? ''}
                        onChange={(e) => updateAccordion(i, 'title', e.target.value)}
                        placeholder="Title"
                        className="mb-2"
                      />
                      <Textarea
                        value={acc.body ?? ''}
                        onChange={(e) => updateAccordion(i, 'body', e.target.value)}
                        placeholder="Body"
                        rows={2}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Terms" subtitle="Text shown on the terms page." />
            <CardBody>
              <Textarea
                label="Terms text"
                value={form.termsText}
                onChange={(e) => setForm((f) => ({ ...f, termsText: e.target.value }))}
                rows={5}
              />
            </CardBody>
          </Card>

          <div className="sticky bottom-4 flex justify-end rounded-xl border border-ink-line bg-white/95 px-4 py-3 shadow-float backdrop-blur">
            <Button type="submit" disabled={saving} size="lg">
              <HiOutlineSave className="h-4 w-4" /> {saving ? 'Saving...' : 'Save settings'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
