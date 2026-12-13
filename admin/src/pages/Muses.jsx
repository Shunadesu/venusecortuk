import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineEye } from 'react-icons/hi';
import api from '../api/axios';

export default function Muses() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const uploadsBase = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '')
    : '';

  const load = () => {
    setLoading(true);
    api
      .get('/admin/muses')
      .then((res) => setList(res.data ?? []))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this muse?')) return;
    try {
      await api.delete(`/admin/muses/${id}`);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Delete failed');
    }
  };

  const getMuseDisciplineLabels = (m) => {
    const disc = m.disciplines ?? [];
    return disc
      .map((d) => (typeof d === 'object' ? d.title : null))
      .filter(Boolean)
      .join(', ') || '–';
  };

  const getMuseImageSrc = (m) => {
    const url = m.imageUrl || (Array.isArray(m.gallery) && m.gallery[0]) || '';
    if (!url) return null;
    return url.startsWith('/') ? `${uploadsBase}${url}` : url;
  };

  const getMuseInfoSnippet = (m) => {
    if (m.bio?.trim()) {
      const text = m.bio.trim().replace(/\s+/g, ' ');
      return text.length > 60 ? `${text.slice(0, 60)}…` : text;
    }
    const count = Array.isArray(m.gallery) ? m.gallery.length : 0;
    const parts = [];
    if (m.slug) parts.push(`/${m.slug}`);
    if (count > 0) parts.push(`${count} images`);
    return parts.length ? parts.join(' · ') : '–';
  };

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-[0.16em] uppercase">
          Muses
        </h1>
        <Link
          to="/muses/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800"
        >
          <HiOutlinePlus className="w-5 h-5" /> Add Muse
        </Link>
      </div>
      {message && <p className="text-sm text-gray-500 mb-4">{message}</p>}
      <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="bg-gray-100 text-left text-sm font-medium text-gray-900">
            <tr>
              <th className="px-4 py-3 w-20">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Disciplines</th>
              <th className="px-4 py-3 max-w-[200px]">Info</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 w-24">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {list.map((m) => {
              const imgSrc = getMuseImageSrc(m);
              return (
                <tr key={m._id} className="text-gray-900">
                  <td className="px-4 py-2">
                    <div className="w-14 h-14 relative rounded border border-gray-200 overflow-hidden bg-gray-100 flex items-center justify-center">
                      {imgSrc ? (
                        <>
                          <img
                            src={imgSrc}
                            alt={m.name}
                            className="absolute inset-0 w-full h-full object-cover muse-thumb-img"
                            onError={(e) => {
                              e.target.classList.add('!hidden');
                              const fallback = e.target.parentElement?.querySelector('.muse-thumb-fallback');
                              if (fallback) {
                                fallback.classList.remove('hidden');
                                fallback.classList.add('flex');
                              }
                            }}
                          />
                          <div className="muse-thumb-fallback hidden absolute inset-0 items-center justify-center text-gray-500 text-lg font-serif">
                            {m.name?.charAt(0) || '?'}
                          </div>
                        </>
                      ) : (
                        <span className="text-gray-500 text-lg font-serif">{m.name?.charAt(0) || '?'}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium">{m.name}</td>
                  <td className="px-4 py-3 text-gray-700">{m.title || '–'}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{getMuseDisciplineLabels(m)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 max-w-[200px] truncate" title={m.bio || undefined}>
                    {getMuseInfoSnippet(m)}
                  </td>
                  <td className="px-4 py-3">{m.featured ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-3 flex gap-2">
                    {m.slug && (
                      <Link
                        to={`/muses/view/${m.slug}`}
                        className="p-1.5 rounded text-gray-600 hover:bg-gray-100"
                        title="View detail"
                      >
                        <HiOutlineEye className="w-4 h-4" />
                      </Link>
                    )}
                    <Link
                      to={`/muses/edit/${m._id}`}
                      className="p-1.5 rounded text-gray-600 hover:bg-gray-100"
                      title="Edit"
                    >
                      <HiOutlinePencil className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(m._id)}
                      className="p-1.5 rounded text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
