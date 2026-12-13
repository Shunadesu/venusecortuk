import { useEffect, useState } from 'react';
import { HiOutlineSave } from 'react-icons/hi';
import api from '../api/axios';

export default function Manifesto() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/admin/manifesto').then(({ data }) => setItems(data?.items ?? [])).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.put('/admin/manifesto', { items });
      setMessage('Saved successfully');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const updateItem = (i, field, value) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = { ...(next[i] || {}), [field]: value };
      return next;
    });
  };

  const addItem = () => setItems((prev) => [...prev, { number: '', text: '' }]);
  const removeItem = (i) => setItems((prev) => prev.filter((_, j) => j !== i));

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Manifesto
      </h1>
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-4">
        {message && (
          <p className={`text-sm ${message.includes('Saved') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
        {items.map((item, i) => (
          <div key={i} className="flex gap-2 items-start p-3 rounded-lg bg-white border border-gray-200">
            <input
              value={item.number ?? ''}
              onChange={(e) => updateItem(i, 'number', e.target.value)}
              placeholder="I"
              className="w-16 px-2 py-1.5 rounded border border-gray-300 bg-white text-gray-900 font-medium"
            />
            <textarea
              value={item.text ?? ''}
              onChange={(e) => updateItem(i, 'text', e.target.value)}
              placeholder="Text..."
              rows={2}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
            />
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="text-red-600 hover:bg-red-50 p-2 rounded"
            >
              Remove
            </button>
          </div>
        ))}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Add item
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
