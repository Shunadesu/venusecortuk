import { useEffect, useState } from 'react';
import { HiOutlineMail } from 'react-icons/hi';
import api from '../api/axios';

export default function Subscribers() {
  const [data, setData] = useState({ subscribers: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    api.get('/admin/subscribers', { params: { page, limit: 50 } })
      .then(({ data: res }) => setData({ subscribers: res.subscribers ?? [], total: res.total ?? 0, page: res.page ?? 1, pages: res.pages ?? 0 }))
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Subscribers
      </h1>
      <p className="text-gray-500 mb-4">Total: {data.total}</p>
      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left text-sm font-medium text-gray-900">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Subscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.subscribers.map((s) => (
              <tr key={s._id} className="text-gray-900">
                <td className="px-4 py-3 flex items-center gap-2">
                  <HiOutlineMail className="w-4 h-4 text-gray-500" />
                  {s.email}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {s.createdAt ? new Date(s.createdAt).toLocaleDateString() : '–'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
