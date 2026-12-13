import { useEffect, useState } from 'react';
import { HiOutlineMail, HiOutlineViewGrid } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

export default function Subscribers() {
  const [data, setData] = useState({ subscribers: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    api
      .get('/admin/subscribers', { params: { page, limit: 50 } })
      .then(({ data: res }) =>
        setData({ subscribers: res.subscribers ?? [], total: res.total ?? 0, page: res.page ?? 1, pages: res.pages ?? 0 })
      )
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Subscribers"
        description={`${data.total} people receive the House newsletter.`}
      />

      <div className="overflow-hidden rounded-xl border border-ink-line bg-white shadow-card">
        <table className="w-full">
          <thead>
            <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              <th className="px-4 py-2.5">Email</th>
              <th className="px-4 py-2.5">Subscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-line/70">
            {loading ? (
              [0, 1, 2].map((i) => (
                <tr key={i}>
                  <td colSpan={2} className="px-4 py-3">
                    <div className="h-4 w-1/2 animate-pulse rounded bg-cream-200" />
                  </td>
                </tr>
              ))
            ) : data.subscribers.length === 0 ? (
              <tr>
                <td colSpan={2}>
                  <EmptyState icon={HiOutlineViewGrid} title="No subscribers yet" description="Signups from the site will appear here." />
                </td>
              </tr>
            ) : (
              data.subscribers.map((s) => (
                <tr key={s._id} className="hover:bg-cream-50">
                  <td className="flex items-center gap-2 px-4 py-3 text-sm text-ink">
                    <HiOutlineMail className="h-4 w-4 text-ink-muted" />
                    {s.email}
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-muted">
                    {s.createdAt ? new Date(s.createdAt).toLocaleDateString() : '–'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data.pages > 1 && (
        <div className="mt-4 flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </Button>
          <span className="text-sm text-ink-muted">
            Page {page} of {data.pages}
          </span>
          <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
