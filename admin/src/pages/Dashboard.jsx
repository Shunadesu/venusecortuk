import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineUserGroup,
  HiOutlineBookOpen,
  HiOutlineViewGrid,
  HiOutlineInbox,
  HiOutlineUsers,
  HiOutlineChartBar,
  HiOutlineCalendar,
  HiOutlineArrowRight,
} from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

const STAT_CARDS = [
  { key: 'muses', to: '/muses', icon: HiOutlineUserGroup, label: 'Muses', hint: 'Profiles published' },
  { key: 'subscribers', to: '/subscribers', icon: HiOutlineViewGrid, label: 'Subscribers', hint: 'Newsletter list' },
  { key: 'messages', to: '/messages', icon: HiOutlineInbox, label: 'Messages', hint: 'Contact enquiries' },
  { key: 'bookings', to: '/bookings', icon: HiOutlineCalendar, label: 'Bookings', hint: 'Requests received' },
  { key: 'users', to: '/users', icon: HiOutlineUsers, label: 'Users', hint: 'Registered accounts' },
  { key: 'visits', to: '/visits', icon: HiOutlineChartBar, label: 'Visits', hint: 'Total page visits' },
];

const QUICK_LINKS = [
  { to: '/muses/new', label: 'Add a Muse' },
  { to: '/manifesto', label: 'Edit Manifesto' },
  { to: '/disciplines', label: 'Disciplines' },
  { to: '/site', label: 'Site Settings' },
  { to: '/fees', label: 'Fees' },
  { to: '/contact', label: 'Contact channels' },
];

export default function Dashboard() {
  const [counts, setCounts] = useState({});
  const [unread, setUnread] = useState({ messages: 0, bookings: 0 });
  const [recentMuses, setRecentMuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [muses, subs, messages, users, bookings, visits] = await Promise.all([
          api.get('/admin/muses').then((r) => r.data ?? []),
          api.get('/admin/subscribers').then((r) => r.data?.total ?? 0),
          api.get('/admin/messages').then((r) => r.data ?? {}),
          api.get('/admin/users').then((r) => r.data?.total ?? 0),
          api.get('/admin/bookings').then((r) => r.data ?? {}),
          api.get('/visits/stats').then((r) => r.data ?? {}).catch(() => ({})),
        ]);
        setCounts({
          muses: muses.length,
          subscribers: subs,
          messages: messages.total ?? 0,
          bookings: bookings.total ?? 0,
          users,
          visits: visits.total ?? 0,
        });
        setUnread({
          messages: (messages.messages ?? []).filter((m) => !m.read).length,
          bookings: (bookings.bookings ?? []).filter((b) => !b.read).length,
        });
        setRecentMuses(
          [...muses]
            .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
            .slice(0, 5)
        );
      } catch {
        setCounts({});
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const value = (key) => (loading ? '–' : counts[key] ?? 0);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A snapshot of the House: content, people and what needs your attention."
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {STAT_CARDS.map(({ key, to, icon: Icon, label, hint }) => (
          <Link
            key={key}
            to={to}
            className="group rounded-xl border border-ink-line bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-float"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-cream-200 text-warm-brown transition-colors group-hover:bg-warm-gold/20">
              <Icon className="h-5 w-5" />
            </div>
            <p className="font-serif text-2xl leading-none text-ink">{value(key)}</p>
            <p className="mt-1 text-sm font-medium text-ink-soft">{label}</p>
            <p className="mt-0.5 text-[11px] text-ink-muted">{hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Needs attention */}
        <Card className="lg:col-span-1">
          <div className="border-b border-ink-line px-5 py-4">
            <h2 className="font-serif text-lg text-ink">Needs attention</h2>
            <p className="mt-0.5 text-sm text-ink-muted">Unread enquiries waiting for a reply.</p>
          </div>
          <div className="divide-y divide-ink-line/70">
            <Link to="/messages" className="flex items-center justify-between px-5 py-3.5 hover:bg-cream-50">
              <span className="flex items-center gap-2 text-sm text-ink-soft">
                <HiOutlineInbox className="h-4 w-4 text-ink-muted" /> Contact messages
              </span>
              <Badge tone={unread.messages ? 'gold' : 'neutral'}>{unread.messages || 0} unread</Badge>
            </Link>
            <Link to="/bookings" className="flex items-center justify-between px-5 py-3.5 hover:bg-cream-50">
              <span className="flex items-center gap-2 text-sm text-ink-soft">
                <HiOutlineCalendar className="h-4 w-4 text-ink-muted" /> Bookings
              </span>
              <Badge tone={unread.bookings ? 'gold' : 'neutral'}>{unread.bookings || 0} unread</Badge>
            </Link>
          </div>
          <div className="border-t border-ink-line px-5 py-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Quick links</p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-full border border-ink-line bg-white px-2.5 py-1 text-xs text-ink-soft transition-colors hover:border-warm-gold/50 hover:text-warm-brown"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent muses */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-ink-line px-5 py-4">
            <div>
              <h2 className="font-serif text-lg text-ink">Recently updated Muses</h2>
              <p className="mt-0.5 text-sm text-ink-muted">Latest changes to the House profiles.</p>
            </div>
            <Link to="/muses" className="inline-flex items-center gap-1 text-sm text-warm-brown hover:underline">
              All Muses <HiOutlineArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-2 p-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-10 animate-pulse rounded-lg bg-cream-200/70" />
              ))}
            </div>
          ) : recentMuses.length === 0 ? (
            <EmptyState
              icon={HiOutlineUserGroup}
              title="No Muses yet"
              description="Create the first Muse profile to see it here."
              action={
                <Link to="/muses/new" className="rounded-lg bg-noir px-4 py-2 text-sm text-cream-50 hover:bg-noir-light">
                  Add Muse
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-ink-line/70">
              {recentMuses.map((m) => (
                <li key={m._id}>
                  <Link to={`/muses/edit/${m._id}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-cream-50">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{m.name}</p>
                      <p className="truncate text-xs text-ink-muted">{m.title || `/${m.slug}`}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge tone={m.visible === false ? 'neutral' : 'green'}>
                        {m.visible === false ? 'Hidden' : 'Live'}
                      </Badge>
                      {m.tier && <Badge tone="gold" className="capitalize">{m.tier}</Badge>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
