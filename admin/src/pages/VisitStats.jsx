import { useEffect, useState } from 'react';
import { HiOutlineChartBar, HiOutlineTrendingUp } from 'react-icons/hi';
import api from '../api/axios';

export default function VisitStats() {
  const [stats, setStats] = useState({ total: 0, today: 0, yesterday: 0, days: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/visits/stats')
      .then(({ data }) => setStats(data))
      .catch(() => setStats({ total: 0, today: 0, yesterday: 0, days: [] }))
      .finally(() => setLoading(false));
  }, []);

  const maxCount = stats.days.length > 0 ? Math.max(...stats.days.map((d) => d.count)) : 1;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Visit Stats
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="rounded-xl bg-white border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                  <HiOutlineChartBar className="w-5 h-5" />
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-[0.1em]">Total ({stats.days.length} days)</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>

            <div className="rounded-xl bg-white border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                  <HiOutlineTrendingUp className="w-5 h-5" />
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-[0.1em]">Today</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.today}</p>
            </div>

            <div className="rounded-xl bg-white border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                  <HiOutlineChartBar className="w-5 h-5" />
                </div>
                <span className="text-sm text-gray-500 uppercase tracking-[0.1em]">Yesterday</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.yesterday}</p>
            </div>
          </div>

          {/* Bar chart */}
          <div className="rounded-xl bg-white border border-gray-200 p-6 mb-6">
            <h2 className="text-sm font-medium text-gray-900 uppercase tracking-[0.1em] mb-4">
              Last {stats.days.length} days
            </h2>
            {stats.days.length === 0 ? (
              <p className="text-gray-400 text-sm">No data yet.</p>
            ) : (
              <div className="flex items-end gap-1 h-40">
                {stats.days.map((day) => {
                  const height = maxCount > 0 ? Math.max((day.count / maxCount) * 100, 2) : 2;
                  const isToday = day.date === new Date().toISOString().split('T')[0];
                  return (
                    <div
                      key={day.date}
                      className="flex-1 flex flex-col items-center gap-1 group"
                      title={`${day.date}: ${day.count} visit${day.count !== 1 ? 's' : ''}`}
                    >
                      <span className="text-xs text-gray-400 group-hover:text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                        {day.count}
                      </span>
                      <div
                        className={`w-full rounded-sm transition-all ${
                          isToday ? 'bg-gray-900' : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-gray-400 truncate w-full text-center">
                        {day.date.slice(5)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Table */}
          <div className="rounded-xl bg-white border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 text-left text-sm font-medium text-gray-900">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Visits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[...stats.days].reverse().map((day) => (
                  <tr key={day.date} className="text-gray-900 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      {new Date(day.date + 'T00:00:00').toLocaleDateString('en-GB', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-4 py-3 text-right font-medium">{day.count}</td>
                  </tr>
                ))}
                {stats.days.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-4 py-6 text-center text-gray-400">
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
