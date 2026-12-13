import { useEffect, useState } from 'react';
import { HiOutlinePlus, HiOutlineTrash, HiOutlineSave, HiOutlineMail } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import Field, { Checkbox } from '../components/ui/Field';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

const EMPTY_CHANNEL = { label: '', role: '', email: '', link: '', visible: true };

export default function Contact() {
  const [channels, setChannels] = useState([EMPTY_CHANNEL]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get('/admin/contact')
      .then(({ data }) => {
        const list = Array.isArray(data) && data.length ? data : [EMPTY_CHANNEL];
        setChannels(list.map((c) => ({ ...c, link: c.link ?? '' })));
      })
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/admin/contact', { channels });
      toast('Contact channels saved.');
    } catch (err) {
      toast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateChannel = (i, field, value) => {
    setChannels((prev) => {
      const next = [...prev];
      next[i] = { ...(next[i] || {}), [field]: value };
      return next;
    });
  };

  const addChannel = () => setChannels((prev) => [...prev, EMPTY_CHANNEL]);
  const removeChannel = (i) => setChannels((prev) => prev.filter((_, j) => j !== i));

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Contact channels"
        description="How visitors reach the House: curation, bookings, press and anything else."
        actions={
          <Button variant="outline" onClick={addChannel}>
            <HiOutlinePlus className="h-4 w-4" /> Add channel
          </Button>
        }
      />

      {loading ? (
        <div className="h-48 animate-pulse rounded-xl bg-cream-200/70" />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {channels.length === 0 && (
            <Card>
              <EmptyState
                icon={HiOutlineMail}
                title="No channels"
                description="Add a channel so visitors know where to write."
                action={<Button onClick={addChannel}>Add channel</Button>}
              />
            </Card>
          )}

          {channels.map((ch, i) => (
            <Card key={i}>
              <CardHeader
                title={`Channel ${i + 1}`}
                subtitle={ch.label || 'Untitled channel'}
                action={
                  <Button variant="danger" size="sm" type="button" onClick={() => removeChannel(i)}>
                    <HiOutlineTrash className="h-3.5 w-3.5" /> Remove
                  </Button>
                }
              />
              <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Label"
                  value={ch.label ?? ''}
                  onChange={(e) => updateChannel(i, 'label', e.target.value)}
                  placeholder="e.g. Curation"
                />
                <Field
                  label="Role"
                  value={ch.role ?? ''}
                  onChange={(e) => updateChannel(i, 'role', e.target.value)}
                  placeholder="e.g. House Liaison"
                />
                <Field
                  label="Email"
                  type="email"
                  value={ch.email ?? ''}
                  onChange={(e) => updateChannel(i, 'email', e.target.value)}
                  placeholder="contact@venusecort.uk"
                />
                <Field
                  label="Phone / WhatsApp link"
                  value={ch.link ?? ''}
                  onChange={(e) => updateChannel(i, 'link', e.target.value)}
                  placeholder="tel:+49... or https://wa.me/49..."
                />
                <Checkbox
                  label="Visible"
                  checked={!!ch.visible}
                  onChange={(e) => updateChannel(i, 'visible', e.target.checked)}
                  className="sm:col-span-2"
                />
              </CardBody>
            </Card>
          ))}

          <div className="flex justify-end">
            <Button type="submit" disabled={saving} size="lg">
              <HiOutlineSave className="h-4 w-4" /> {saving ? 'Saving...' : 'Save channels'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
