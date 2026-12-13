import { NavLink } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineCog,
  HiOutlineUserGroup,
  HiOutlineBookOpen,
  HiOutlineDocumentText,
  HiOutlineMail,
  HiOutlineCurrencyEuro,
  HiOutlineUsers,
  HiOutlineInbox,
  HiOutlineViewGrid,
  HiOutlineCalendar,
  HiOutlineChartBar,
} from 'react-icons/hi';

const nav = [
  { to: '/', icon: HiOutlineHome, label: 'Dashboard' },
  { to: '/site', icon: HiOutlineCog, label: 'Site Settings' },
  { to: '/muses', icon: HiOutlineUserGroup, label: 'Muses' },
  { to: '/disciplines', icon: HiOutlineBookOpen, label: 'Disciplines' },
  { to: '/fees', icon: HiOutlineCurrencyEuro, label: 'Fees' },
  { to: '/manifesto', icon: HiOutlineDocumentText, label: 'Manifesto' },
  { to: '/contact', icon: HiOutlineMail, label: 'Contact' },
  { to: '/subscribers', icon: HiOutlineViewGrid, label: 'Subscribers' },
  { to: '/messages', icon: HiOutlineInbox, label: 'Messages' },
  { to: '/bookings', icon: HiOutlineCalendar, label: 'Bookings' },
  { to: '/users', icon: HiOutlineUsers, label: 'Users' },
  { to: '/visits', icon: HiOutlineChartBar, label: 'Visit Stats' },
];

export default function Sidebar() {
  return (
    <aside className="w-56 shrink-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h1 className="font-semibold text-gray-900 text-lg tracking-[0.2em] uppercase">
          Admin
        </h1>
      </div>
      <nav className="p-2 flex-1">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 text-sm tracking-[0.12em] uppercase transition-colors ${
                isActive
                  ? 'bg-gray-100 text-gray-900 border border-gray-200'
                  : 'hover:bg-gray-50'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
