import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiOutlineLockClosed, HiOutlineMail } from 'react-icons/hi';
import api from '../api/axios';
import { useAuthStore } from '../store/authStore';
import Button from '../components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token, setAuth } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (token) navigate(from, { replace: true });
  }, [token, from, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/admin/login', { email, password });
      setAuth(data.token, data.user);
      navigate(from, { replace: true });
    } catch (err) {
      let msg = err.response?.data?.message || err.message;
      if (!msg) {
        msg = err.code === 'ERR_NETWORK'
          ? 'Cannot connect to server. Check that the backend is running (port 2802).'
          : 'Login failed. Check email and password.';
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-cream-50">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-noir p-12 text-cream-100 lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-cream-500/20" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-cream-500/10" />
        <div>
          <p className="font-serif text-3xl tracking-[0.2em]">VENUS</p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-cream-500">House Admin</p>
        </div>
        <div className="relative max-w-sm">
          <p className="font-serif text-4xl leading-tight text-cream-100">
            Curating beauty, presence and discretion.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream-500/80">
            Manage muses, disciplines and the manifesto, and stay close to the people who write to the House.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.25em] text-cream-500/60">venusecort.uk</p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm animate-slide-up">
          <div className="mb-8 lg:hidden">
            <p className="font-serif text-2xl tracking-[0.18em] text-ink">VENUS</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ink-muted">House Admin</p>
          </div>
          <h1 className="font-serif text-3xl text-ink">Welcome back</h1>
          <p className="mt-1 text-sm text-ink-muted">Sign in to continue to the admin panel.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="label">
                Email
              </label>
              <div className="relative">
                <HiOutlineMail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field pl-10"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="label">
                Password
              </label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pl-10"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
