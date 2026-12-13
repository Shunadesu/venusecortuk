import { useEffect, useState } from 'react';
import { HiOutlineSave } from 'react-icons/hi';
import api from '../api/axios';

export default function Contact() {
  const [channels, setChannels] = useState([{ label: '', role: '', email: '', link: '', visible: true }]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/admin/contact').then(({ data }) => {
      const list = Array.isArray(data) && data.length ? data : [{ label: '', role: '', email: '', link: '', visible: true }];
      setChannels(list.map((c) => ({ ...c, link: c.link ?? '' })));
    }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.put('/admin/contact', { channels });
      setMessage('Saved successfully');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed');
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

  const addChannel = () => setChannels((prev) => [...prev, { label: '', role: '', email: '', link: '', visible: true }]);
  const removeChannel = (i) => setChannels((prev) => prev.filter((_, j) => j !== i));

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Contact Channels
      </h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        {message && (
          <p className={`text-sm ${message.includes('Saved') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
        {channels.map((ch, i) => (
          <div key={i} className="p-4 rounded-xl bg-white border border-gray-200 space-y-3">
            <input
              value={ch.label ?? ''}
              onChange={(e) => updateChannel(i, 'label', e.target.value)}
              placeholder="Label (e.g. Curation)"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
            <input
              value={ch.role ?? ''}
              onChange={(e) => updateChannel(i, 'role', e.target.value)}
              placeholder="Role (e.g. House Liaison)"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
            <input
              type="email"
              value={ch.email ?? ''}
              onChange={(e) => updateChannel(i, 'email', e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
            <input
              type="text"
              value={ch.link ?? ''}
              onChange={(e) => updateChannel(i, 'link', e.target.value)}
              placeholder="Phone / WhatsApp link (e.g. tel:+4915234628558 or https://wa.me/49...)"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                checked={!!ch.visible}
                onChange={(e) => updateChannel(i, 'visible', e.target.checked)}
              />
              Visible
            </label>
            <button type="button" onClick={() => removeChannel(i)} className="text-sm text-red-600 hover:underline">
              Remove channel
            </button>
          </div>
        ))}
        <div className="flex gap-2">
          <button type="button" onClick={addChannel} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
            Add channel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            <HiOutlineSave className="w-5 h-5" /> Save
          </button>
        </div>
      </form>
    </div>
  );
}
