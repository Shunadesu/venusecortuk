import { useEffect, useState } from 'react';
import { HiOutlineMail, HiOutlineCheck } from 'react-icons/hi';
import api from '../api/axios';

export default function Messages() {
  const [data, setData] = useState({ messages: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    api.get('/admin/messages', { params: { page, limit: 20 } })
      .then(({ data: res }) => setData({ messages: res.messages ?? [], total: res.total ?? 0, page: res.page ?? 1, pages: res.pages ?? 0 }))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), [page]);

  const markRead = async (id) => {
    try {
      await api.patch(`/admin/messages/${id}`);
      load();
    } catch {}
  };

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Contact Messages
      </h1>
      <p className="text-gray-500 mb-4">Total: {data.total}</p>
      <div className="space-y-3">
        {data.messages.map((m) => (
          <div
            key={m._id}
            className={`p-4 rounded-xl border bg-white border-gray-200 ${m.read ? 'opacity-60' : ''}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-gray-900 font-medium">
                  <HiOutlineMail className="w-4 h-4 shrink-0" />
                  {m.name || 'No name'} — {m.email}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">Channel: {m.channel || '–'}</p>
                {m.subject && <p className="text-sm text-gray-600 mt-1">Subject: {m.subject}</p>}
                <p className="mt-2 text-gray-900">{m.message}</p>
                <p className="text-xs text-gray-500 mt-2">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              {!m.read && (
                <button
                  type="button"
                  onClick={() => markRead(m._id)}
                  className="flex items-center gap-1 text-sm text-gray-700 hover:underline shrink-0"
                >
                  <HiOutlineCheck className="w-4 h-4" /> Mark read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {data.pages > 1 && (
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1.5 rounded-lg border border-gray-300 disabled:opacity-50 text-gray-700 hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="py-1.5 text-gray-600">Page {page} of {data.pages}</span>
          <button
            type="button"
            disabled={page >= data.pages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-lg border border-gray-300 disabled:opacity-50 text-gray-700 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
