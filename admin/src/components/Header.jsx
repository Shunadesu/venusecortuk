import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiOutlineLogout, HiOutlineMenu, HiOutlineChevronDown } from 'react-icons/hi';
import { useAuthStore } from '../store/authStore';
import { useUiStore } from '../store/uiStore';

const TITLES = {
  '/': 'Dashboard',
  '/site': 'Site Settings',
  '/muses': 'Muses',
  '/disciplines': 'Disciplines',
  '/fees': 'Fees',
  '/manifesto': 'Manifesto',
  '/contact': 'Contact',
  '/subscribers': 'Subscribers',
  '/messages': 'Messages',
  '/bookings': 'Bookings',
  '/users': 'Users',
  '/visits': 'Visit Stats',
};

function titleFor(pathname) {
  if (TITLES[pathname]) return TITLES[pathname];
  const match = Object.keys(TITLES)
    .filter((k) => k !== '/' && pathname.startsWith(k))
    .sort((a, b) => b.length - a.length)[0];
  if (!match) return 'Admin';
  if (pathname.startsWith('/muses/new')) return 'Add Muse';
  if (pathname.startsWith('/muses/edit')) return 'Edit Muse';
  if (pathname.startsWith('/muses/view')) return 'Muse Detail';
  return TITLES[match];
}

export default function Header() {
  const { user, logout } = useAuthStore();
  const { setMobileOpen } = useUiStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const email = user?.email || '';
  const initial = email.charAt(0).toUpperCase() || 'A';

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-ink-line bg-cream-50/90 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-1.5 text-ink-soft hover:bg-cream-200 hover:text-ink lg:hidden"
          aria-label="Open menu"
        >
          <HiOutlineMenu className="h-5 w-5" />
        </button>
        <h2 className="truncate font-serif text-xl text-ink">{titleFor(location.pathname)}</h2>
      </div>

      <div className="relative flex items-center gap-3" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-ink-line bg-white py-1 pl-1 pr-2 transition-colors hover:border-ink-muted/50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-noir font-serif text-sm text-cream-50">
            {initial}
          </span>
          <span className="hidden max-w-[180px] truncate text-sm text-ink-soft sm:block">{email}</span>
          <HiOutlineChevronDown className="h-4 w-4 text-ink-muted" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-12 w-64 animate-slide-up overflow-hidden rounded-lg border border-ink-line bg-white shadow-float">
            <div className="border-b border-ink-line px-4 py-3">
              <p className="truncate text-sm font-medium text-ink">{user?.name || 'Admin'}</p>
              <p className="truncate text-xs text-ink-muted">{email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-ink-soft transition-colors hover:bg-cream-100 hover:text-red-600"
            >
              <HiOutlineLogout className="h-4 w-4" /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
