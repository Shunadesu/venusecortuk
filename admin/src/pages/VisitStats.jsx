import { useEffect, useState } from 'react';
import { HiOutlineChartBar, HiOutlineTrendingUp, HiOutlineCalendar } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

export default function VisitStats() {
  const [stats, setStats] = useState({ total: 0, today: 0, yesterday: 0, days: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/visits/stats')
      .then(({ data }) => setStats(data))
      .catch(() => toast('Could not load visit stats', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const maxCount = stats.days.length > 0 ? Math.max(...stats.days.map((d) => d.count)) : 1;

  const summary = [
    { label: `Total (${stats.days.length} days)`, value: stats.total, icon: HiOutlineChartBar, tone: 'text-ink-soft bg-cream-200' },
    { label: 'Today', value: stats.today, icon: HiOutlineTrendingUp, tone: 'text-emerald-700 bg-emerald-50' },
    { label: 'Yesterday', value: stats.yesterday, icon: HiOutlineCalendar, tone: 'text-ink-soft bg-cream-200' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Visit Stats"
        description="Traffic to the public site, tracked per day."
      />

      {loading ? (
        <div className="h-64 animate-pulse rounded-xl bg-cream-200/70" />
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {summary.map(({ label, value, icon: Icon, tone }) => (
              <Card key={label} className="p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-cream-200">
                  <Icon className="h-5 w-5 text-warm-brown" />
                </div>
                <p className="font-serif text-3xl leading-none text-ink">{value}</p>
                <p className="mt-1 text-sm text-ink-muted">{label}</p>
              </Card>
            ))}
          </div>

          <Card className="mb-6 p-6">
            <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Last {stats.days.length} days
            </h2>
            {stats.days.length === 0 ? (
              <EmptyState icon={HiOutlineChartBar} title="No data yet" description="Visits will be charted once the site receives traffic." />
            ) : (
              <div className="flex h-44 items-end gap-1">
                {stats.days.map((day) => {
                  const height = maxCount > 0 ? Math.max((day.count / maxCount) * 100, 2) : 2;
                  const isToday = day.date === new Date().toISOString().split('T')[0];
                  return (
                    <div
                      key={day.date}
                      className="group flex flex-1 flex-col items-center gap-1"
                      title={`${day.date}: ${day.count} visit${day.count !== 1 ? 's' : ''}`}
                    >
                      <span className="text-[10px] text-ink-muted opacity-0 transition-opacity group-hover:opacity-100">
                        {day.count}
                      </span>
                      <div
                        className={`w-full rounded-sm transition-colors ${
                          isToday ? 'bg-warm-gold' : 'bg-cream-400 group-hover:bg-warm-amber'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                      <span className="w-full truncate text-center text-[10px] text-ink-muted">{day.date.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          <div className="overflow-hidden rounded-xl border border-ink-line bg-white shadow-card">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5 text-right">Visits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-line/70">
                {[...stats.days].reverse().map((day) => (
                  <tr key={day.date} className="hover:bg-cream-50">
                    <td className="px-4 py-3 text-sm text-ink">
                      {new Date(day.date + 'T00:00:00').toLocaleDateString('en-GB', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-medium text-ink">{day.count}</td>
                  </tr>
                ))}
                {stats.days.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-4 py-10 text-center text-sm text-ink-muted">
                      No data yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
