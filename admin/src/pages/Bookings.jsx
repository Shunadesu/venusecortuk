import { useEffect, useState } from 'react';
import { HiOutlineCalendar, HiOutlineCheck } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

export default function Bookings() {
  const [data, setData] = useState({ bookings: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    api
      .get('/admin/bookings', { params: { page, limit: 20 } })
      .then(({ data: res }) =>
        setData({ bookings: res.bookings ?? [], total: res.total ?? 0, page: res.page ?? 1, pages: res.pages ?? 0 })
      )
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), [page]);

  const markRead = async (id) => {
    try {
      await api.patch(`/admin/bookings/${id}`);
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Bookings"
        description={`${data.total} booking requests received.`}
      />

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-cream-200/70" />
          ))}
        </div>
      ) : data.bookings.length === 0 ? (
        <div className="rounded-xl border border-ink-line bg-white shadow-card">
          <EmptyState icon={HiOutlineCalendar} title="No bookings" description="New requests will appear here." />
        </div>
      ) : (
        <div className="space-y-3">
          {data.bookings.map((b) => (
            <div
              key={b._id}
              className={`rounded-xl border border-ink-line bg-white p-4 shadow-card transition-opacity ${
                b.read ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <HiOutlineCalendar className="h-4 w-4 shrink-0 text-ink-muted" />
                    <span className="font-medium text-ink">
                      {b.muse?.name ?? 'Muse'} · {b.firstName} {b.lastName}
                    </span>
                    {!b.read && <Badge tone="gold">New</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">
                    {b.email} {b.phone ? `· ${b.phone}` : ''}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {b.durationLabel || '–'} · {b.date} {b.time}
                    {b.price != null && b.price > 0 ? ` · ${b.price} €` : ''}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Contact: {b.preferredContact === 'phone' ? 'Phone' : 'Email'} · {new Date(b.createdAt).toLocaleString()}
                  </p>
                </div>
                {!b.read && (
                  <Button variant="outline" size="sm" onClick={() => markRead(b._id)}>
                    <HiOutlineCheck className="h-4 w-4" /> Mark read
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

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
