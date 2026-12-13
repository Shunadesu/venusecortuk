import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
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
  HiOutlineChevronLeft,
  HiOutlineX,
} from 'react-icons/hi';
import { useUiStore } from '../store/uiStore';

const GROUPS = [
  {
    label: 'Tổng quan',
    items: [{ to: '/', icon: HiOutlineHome, label: 'Dashboard', end: true }],
  },
  {
    label: 'Nội dung',
    items: [
      { to: '/muses', icon: HiOutlineUserGroup, label: 'Muses' },
      { to: '/disciplines', icon: HiOutlineBookOpen, label: 'Disciplines' },
      { to: '/manifesto', icon: HiOutlineDocumentText, label: 'Manifesto' },
      { to: '/fees', icon: HiOutlineCurrencyEuro, label: 'Fees' },
    ],
  },
  {
    label: 'Liên hệ',
    items: [
      { to: '/contact', icon: HiOutlineMail, label: 'Contact' },
      { to: '/messages', icon: HiOutlineInbox, label: 'Messages' },
      { to: '/bookings', icon: HiOutlineCalendar, label: 'Bookings' },
      { to: '/subscribers', icon: HiOutlineViewGrid, label: 'Subscribers' },
    ],
  },
  {
    label: 'Hệ thống',
    items: [
      { to: '/users', icon: HiOutlineUsers, label: 'Users' },
      { to: '/visits', icon: HiOutlineChartBar, label: 'Visit Stats' },
      { to: '/site', icon: HiOutlineCog, label: 'Site Settings' },
    ],
  },
];

function NavItem({ to, icon: Icon, label, end, collapsed, onNavigate }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-lg py-2 text-sm transition-colors ${
          collapsed ? 'justify-center px-2' : 'px-3'
        } ${
          isActive
            ? 'bg-warm-gold/12 font-medium text-ink'
            : 'text-ink-soft hover:bg-cream-200/70 hover:text-ink'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full transition-colors ${
              isActive ? 'bg-warm-gold' : 'bg-transparent'
            }`}
          />
          <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-warm-brown' : ''}`} />
          {!collapsed && <span className="truncate">{label}</span>}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const { sidebarCollapsed, mobileOpen, toggleSidebar, closeMobile } = useUiStore();
  const location = useLocation();

  useEffect(() => {
    closeMobile();
  }, [location.pathname, closeMobile]);

  const content = (collapsed, isMobile) => (
    <>
      <div
        className={`flex h-16 shrink-0 items-center border-b border-ink-line ${
          collapsed && !isMobile ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        {(!collapsed || isMobile) && (
          <div className="min-w-0">
            <p className="font-serif text-xl leading-none tracking-[0.12em] text-ink">VENUS</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-ink-muted">Admin</p>
          </div>
        )}
        {isMobile ? (
          <button
            type="button"
            onClick={closeMobile}
            className="rounded-md p-1.5 text-ink-muted hover:bg-cream-200 hover:text-ink"
            aria-label="Close menu"
          >
            <HiOutlineX className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={toggleSidebar}
            className="hidden rounded-md p-1.5 text-ink-muted transition-colors hover:bg-cream-200 hover:text-ink lg:inline-flex"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <HiOutlineChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      <nav className={`flex-1 overflow-y-auto overflow-x-hidden ${collapsed && !isMobile ? 'px-2 py-3' : 'px-3 py-4'}`}>
        {GROUPS.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            {(!collapsed || isMobile) && (
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavItem
                  key={item.to}
                  {...item}
                  collapsed={collapsed && !isMobile}
                  onNavigate={isMobile ? closeMobile : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {(!collapsed || isMobile) && (
        <div className="shrink-0 border-t border-ink-line px-4 py-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">venusecort.uk</p>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Desktop / tablet */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-ink-line bg-white transition-[width] duration-200 lg:flex ${
          sidebarCollapsed ? 'w-[68px]' : 'w-60'
        }`}
      >
        {content(sidebarCollapsed, false)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 animate-fade-in bg-noir/40" onClick={closeMobile} />
          <aside className="relative z-10 flex h-full w-64 animate-slide-in-left flex-col border-r border-ink-line bg-white shadow-float">
            {content(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
