import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineUserGroup,
  HiOutlineBookOpen,
  HiOutlineViewGrid,
  HiOutlineInbox,
  HiOutlineUsers,
  HiOutlineDocumentText,
} from 'react-icons/hi';
import api from '../api/axios';

const cards = [
  { to: '/muses', icon: HiOutlineUserGroup, label: 'Muses', key: 'muses' },
  { to: '/disciplines', icon: HiOutlineBookOpen, label: 'Disciplines', key: 'disciplines' },
  { to: '/subscribers', icon: HiOutlineViewGrid, label: 'Subscribers', key: 'subscribers' },
  { to: '/messages', icon: HiOutlineInbox, label: 'Messages', key: 'messages' },
  { to: '/users', icon: HiOutlineUsers, label: 'Users', key: 'users' },
  { to: '/manifesto', icon: HiOutlineDocumentText, label: 'Manifesto', key: 'manifesto' },
];

export default function Dashboard() {
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [muses, disciplines, subs, messages, users] = await Promise.all([
          api.get('/admin/muses').then((r) => r.data?.length ?? 0),
          api.get('/admin/disciplines').then((r) => r.data?.length ?? 0),
          api.get('/admin/subscribers').then((r) => r.data?.total ?? 0),
          api.get('/admin/messages').then((r) => r.data?.total ?? 0),
          api.get('/admin/users').then((r) => r.data?.total ?? 0),
        ]);
        setCounts({ muses, disciplines, subscribers: subs, messages, users });
      } catch {
        setCounts({});
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const countMap = {
    muses: counts.muses ?? '–',
    disciplines: counts.disciplines ?? '–',
    subscribers: counts.subscribers ?? '–',
    messages: counts.messages ?? '–',
    users: counts.users ?? '–',
    manifesto: 'Edit',
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 tracking-[0.16em] uppercase">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ to, icon: Icon, label, key }) => (
          <Link
            key={key}
            to={to}
            className="flex items-center gap-4 p-5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700">
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900">{label}</p>
              <p className="text-sm text-gray-500">
                {loading ? '...' : countMap[key]}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
