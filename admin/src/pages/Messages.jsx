import { useEffect, useState } from 'react';
import { HiOutlineMail, HiOutlineCheck, HiOutlineInbox } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

export default function Messages() {
  const [data, setData] = useState({ messages: [], total: 0, page: 1, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    api
      .get('/admin/messages', { params: { page, limit: 20 } })
      .then(({ data: res }) =>
        setData({ messages: res.messages ?? [], total: res.total ?? 0, page: res.page ?? 1, pages: res.pages ?? 0 })
      )
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), [page]);

  const markRead = async (id) => {
    try {
      await api.patch(`/admin/messages/${id}`);
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Contact messages"
        description={`${data.total} messages sent through the contact form.`}
      />

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-cream-200/70" />
          ))}
        </div>
      ) : data.messages.length === 0 ? (
        <div className="rounded-xl border border-ink-line bg-white shadow-card">
          <EmptyState icon={HiOutlineInbox} title="No messages" description="New enquiries will appear here." />
        </div>
      ) : (
        <div className="space-y-3">
          {data.messages.map((m) => (
            <div
              key={m._id}
              className={`rounded-xl border border-ink-line bg-white p-4 shadow-card transition-opacity ${
                m.read ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <HiOutlineMail className="h-4 w-4 shrink-0 text-ink-muted" />
                    <span className="font-medium text-ink">{m.name || 'No name'}</span>
                    <span className="text-sm text-ink-muted">{m.email}</span>
                    {!m.read && <Badge tone="gold">New</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    Channel: {m.channel || '–'} · {new Date(m.createdAt).toLocaleString()}
                  </p>
                  {m.subject && <p className="mt-2 text-sm font-medium text-ink-soft">Subject: {m.subject}</p>}
                  <p className="mt-2 whitespace-pre-line text-sm text-ink-soft">{m.message}</p>
                </div>
                {!m.read && (
                  <Button variant="outline" size="sm" onClick={() => markRead(m._id)}>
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
