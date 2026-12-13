import { useEffect, useState } from 'react';
import { HiOutlinePencil, HiOutlineTrash, HiOutlinePlus } from 'react-icons/hi';
import api from '../api/axios';

export default function Disciplines() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    slug: '',
    title: '',
    pronunciation: '',
    partOfSpeech: '',
    definition: '',
    description: '',
    includes: '',
    order: 0,
    visible: true,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const load = () => {
    setLoading(true);
    api.get('/admin/disciplines').then(({ data }) => setList(data ?? [])).finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  const openCreate = () => {
    setEditing('new');
    setForm({
      slug: '',
      title: '',
      pronunciation: '',
      partOfSpeech: '',
      definition: '',
      description: '',
      includes: '',
      order: list.length,
      visible: true,
    });
  };

  const openEdit = (d) => {
    setEditing(d._id);
    setForm({
      slug: d.slug ?? '',
      title: d.title ?? '',
      pronunciation: d.pronunciation ?? '',
      partOfSpeech: d.partOfSpeech ?? '',
      definition: d.definition ?? '',
      description: d.description ?? '',
      includes: Array.isArray(d.includes) ? d.includes.join('\n') : (d.includes ?? ''),
      order: d.order ?? 0,
      visible: d.visible !== false,
    });
  };

  const closeModal = () => setEditing(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    const payload = { ...form, includes: form.includes ? form.includes.split('\n').map((s) => s.trim()).filter(Boolean) : [] };
    try {
      if (editing === 'new') {
        await api.post('/admin/disciplines', payload);
        setMessage('Discipline created');
      } else {
        await api.put(`/admin/disciplines/${editing}`, payload);
        setMessage('Discipline updated');
      }
      closeModal();
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Request failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this discipline?')) return;
    try {
      await api.delete(`/admin/disciplines/${id}`);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-[0.16em] uppercase">
          Disciplines
        </h1>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800"
        >
          <HiOutlinePlus className="w-5 h-5" /> Add Discipline
        </button>
      </div>
      {message && <p className="text-sm text-gray-500 mb-4">{message}</p>}
      <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-100 text-left text-sm font-medium text-gray-900">
            <tr>
              <th className="px-4 py-3 w-12">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3 whitespace-nowrap">Pronunciation</th>
              <th className="px-4 py-3 max-w-[240px]">Definition</th>
              <th className="px-4 py-3 w-20 text-center">Visible</th>
              <th className="px-4 py-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {list.map((d) => (
              <tr key={d._id} className="text-gray-900">
                <td className="px-4 py-3 text-gray-500 tabular-nums">{d.order ?? 0}</td>
                <td className="px-4 py-3 font-medium">{d.title}</td>
                <td className="px-4 py-3 text-gray-600">{d.slug}</td>
                <td className="px-4 py-3 text-gray-600 text-sm">{d.pronunciation || '—'}</td>
                <td className="px-4 py-3 text-gray-600 text-sm max-w-[240px] truncate" title={d.definition || ''}>
                  {d.definition ? (d.definition.length > 48 ? `${d.definition.slice(0, 48)}…` : d.definition) : '—'}
                </td>
                <td className="px-4 py-3 text-center">
                  {d.visible !== false ? (
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">Yes</span>
                  ) : (
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">No</span>
                  )}
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button type="button" onClick={() => openEdit(d)} className="p-1.5 rounded text-gray-600 hover:bg-gray-100" title="Edit">
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => handleDelete(d._id)} className="p-1.5 rounded text-red-600 hover:bg-red-50" title="Delete">
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-white rounded-xl shadow-lg max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 border border-gray-200" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{editing === 'new' ? 'Add Discipline' : 'Edit Discipline'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name / Title</label>
                <input
                  placeholder="e.g. Kink"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input
                  placeholder="e.g. kink (lowercase, no spaces)"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pronunciation</label>
                  <input
                    placeholder='e.g. /kıŋk/'
                    value={form.pronunciation}
                    onChange={(e) => setForm((f) => ({ ...f, pronunciation: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Part of speech</label>
                  <input
                    placeholder="e.g. noun"
                    value={form.partOfSpeech}
                    onChange={(e) => setForm((f) => ({ ...f, partOfSpeech: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Definition (short, one line)</label>
                <input
                  placeholder="e.g. A form of sexual behavior involving unusual or unconventional practices."
                  value={form.definition}
                  onChange={(e) => setForm((f) => ({ ...f, definition: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description (extended / philosophy)</label>
                <textarea
                  placeholder="e.g. We view kink as a disciplined exploration of power, sensation, and inner truth..."
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={5}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 resize-y"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Includes (one per line)</label>
                <textarea
                  placeholder={'e.g.\ndominance or submission\nsensory play\nrestraint and rope work'}
                  value={form.includes}
                  onChange={(e) => setForm((f) => ({ ...f, includes: e.target.value }))}
                  rows={6}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 font-mono text-sm resize-y"
                />
                <p className="mt-1 text-xs text-gray-500">One per line. E.g.: dominance or submission, sensory play, role exploration.</p>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
                  <input
                    type="number"
                    min={0}
                    value={form.order}
                    onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                    className="w-24 px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.visible}
                    onChange={(e) => setForm((f) => ({ ...f, visible: e.target.checked }))}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-700">Visible on site</span>
                </label>
              </div>
              <div className="flex gap-2 pt-2 border-t border-gray-200">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
