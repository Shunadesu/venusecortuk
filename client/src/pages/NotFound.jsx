import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <div className="pt-14 min-h-screen flex flex-col items-center justify-center px-4 text-center bg-cream">
      <Helmet>
        <title>Page not found — Venusescort</title>
      </Helmet>
      <p className="text-[10px] uppercase tracking-[0.4em] text-noir/50 mb-4">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-noir mb-6">Page not found</h1>
      <p className="text-noir/60 mb-10 max-w-sm">
        The page you are looking for has left the House.
      </p>
      <Link
        to="/"
        className="px-6 py-3 border border-noir text-noir font-medium tracking-widest uppercase hover:bg-noir hover:text-cream transition-colors"
      >
        Return home
      </Link>
    </div>
  );
}
