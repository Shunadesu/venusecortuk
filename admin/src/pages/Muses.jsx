import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlinePlus,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiStar,
  HiOutlineStar,
  HiOutlineSearch,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge, { TIER_TONES } from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { toast } from '../components/ui/Toast';
import { resolveImageUrl } from '../components/ImageUploader';

export default function Muses() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState('all');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyHidden, setOnlyHidden] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get('/admin/muses')
      .then((res) => setList(res.data ?? []))
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/muses/${pendingDelete._id}`);
      toast('Muse deleted.');
      setPendingDelete(null);
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const toggleField = async (muse, field) => {
    const value = !(muse[field] ?? false);
    setList((prev) => prev.map((m) => (m._id === muse._id ? { ...m, [field]: value } : m)));
    try {
      await api.put(`/admin/muses/${muse._id}`, { [field]: value });
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
      load();
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((m) => {
      if (q && ![m.name, m.slug, m.title].filter(Boolean).some((v) => String(v).toLowerCase().includes(q))) {
        return false;
      }
      if (tier !== 'all' && (m.tier || 'sweet') !== tier) return false;
      if (onlyFeatured && !m.featured) return false;
      if (onlyHidden && m.visible !== false) return false;
      return true;
    });
  }, [list, query, tier, onlyFeatured, onlyHidden]);

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Muses"
        description="Every profile in the House, with visibility and featured status at a glance."
        actions={
          <Button as={Link} to="/muses/new">
            <HiOutlinePlus className="h-4 w-4" /> Add Muse
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative">
          <HiOutlineSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, slug, title..."
            className="field w-64 pl-8"
          />
        </div>
        <select value={tier} onChange={(e) => setTier(e.target.value)} className="field w-auto">
          <option value="all">All tiers</option>
          <option value="sweet">Sweet</option>
          <option value="premium">Premium</option>
          <option value="excellente">Excellente</option>
          <option value="elite">Elite</option>
        </select>
        <label className="flex cursor-pointer items-center gap-1.5 text-sm text-ink-soft">
          <input type="checkbox" checked={onlyFeatured} onChange={(e) => setOnlyFeatured(e.target.checked)} />
          Featured
        </label>
        <label className="flex cursor-pointer items-center gap-1.5 text-sm text-ink-soft">
          <input type="checkbox" checked={onlyHidden} onChange={(e) => setOnlyHidden(e.target.checked)} />
          Hidden
        </label>
        <span className="ml-auto text-sm text-ink-muted">
          {filtered.length} of {list.length}
        </span>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-cream-200/70" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="rounded-xl border border-ink-line bg-white shadow-card">
          <EmptyState
            icon={HiOutlineUserGroup}
            title="No Muses yet"
            description="Add the first profile to start building the House."
            action={
              <Button as={Link} to="/muses/new">
                <HiOutlinePlus className="h-4 w-4" /> Add Muse
              </Button>
            }
          />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-ink-line bg-white shadow-card">
          <table className="w-full min-w-[860px]">
            <thead>
              <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                <th className="px-4 py-2.5">Muse</th>
                <th className="px-4 py-2.5">Disciplines</th>
                <th className="px-4 py-2.5 w-24">Tier</th>
                <th className="px-4 py-2.5 w-40">Info</th>
                <th className="px-4 py-2.5 w-28 text-center">Visible</th>
                <th className="px-4 py-2.5 w-24 text-center">Featured</th>
                <th className="px-4 py-2.5 w-28 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-line/70">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-ink-muted">
                    No Muses match the filters.
                  </td>
                </tr>
              )}
              {filtered.map((m) => {
                const imgSrc = resolveImageUrl(m.imageUrl || (Array.isArray(m.gallery) ? m.gallery[0] : ''));
                const visible = m.visible !== false;
                const disciplines = (m.disciplines ?? []).filter((d) => typeof d === 'object');
                const info = m.bio?.trim()
                  ? `${m.bio.trim().replace(/\s+/g, ' ').slice(0, 60)}${m.bio.trim().length > 60 ? '…' : ''}`
                  : Array.isArray(m.gallery) && m.gallery.length
                  ? `${m.gallery.length} images`
                  : '–';
                return (
                  <tr key={m._id} className={`transition-colors hover:bg-cream-50 ${visible ? '' : 'opacity-60'}`}>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-ink-line bg-cream-200">
                          {imgSrc ? (
                            <img
                              src={imgSrc}
                              alt={m.name}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling?.classList?.remove('hidden');
                              }}
                            />
                          ) : null}
                          <span className={`font-serif text-ink-muted ${imgSrc ? 'hidden' : ''}`}>
                            {m.name?.charAt(0) || '?'}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-ink">{m.name}</div>
                          <div className="truncate text-xs text-ink-muted">{m.title || `/${m.slug}`}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex max-w-[220px] flex-wrap gap-1">
                        {disciplines.slice(0, 3).map((d) => (
                          <Badge key={d._id}>{d.title}</Badge>
                        ))}
                        {disciplines.length > 3 && <Badge>+{disciplines.length - 3}</Badge>}
                        {disciplines.length === 0 && <span className="text-xs text-ink-muted">–</span>}
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <Badge tone={TIER_TONES[m.tier] || 'gold'} className="capitalize">
                        {m.tier || 'sweet'}
                      </Badge>
                    </td>
                    <td className="max-w-[160px] truncate px-4 py-2 text-xs text-ink-muted" title={m.bio || undefined}>
                      {info}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => toggleField(m, 'visible')}
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                          visible
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'border-ink-line bg-cream-200 text-ink-soft hover:bg-cream-300'
                        }`}
                        title={visible ? 'Hide from site' : 'Show on site'}
                      >
                        {visible ? <HiOutlineEye className="h-3.5 w-3.5" /> : <HiOutlineEyeOff className="h-3.5 w-3.5" />}
                        {visible ? 'On' : 'Off'}
                      </button>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => toggleField(m, 'featured')}
                        className={`rounded p-1.5 transition-colors ${
                          m.featured ? 'text-warm-gold hover:bg-warm-gold/10' : 'text-ink-muted/50 hover:bg-cream-200'
                        }`}
                        title={m.featured ? 'Remove from featured' : 'Mark as featured'}
                      >
                        {m.featured ? <HiStar className="h-4 w-4" /> : <HiOutlineStar className="h-4 w-4" />}
                      </button>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex justify-end gap-1">
                        {m.slug && (
                          <Link
                            to={`/muses/view/${m.slug}`}
                            className="rounded p-1.5 text-ink-soft hover:bg-cream-200"
                            title="View detail"
                          >
                            <HiOutlineEye className="h-4 w-4" />
                          </Link>
                        )}
                        <Link
                          to={`/muses/edit/${m._id}`}
                          className="rounded p-1.5 text-ink-soft hover:bg-cream-200"
                          title="Edit"
                        >
                          <HiOutlinePencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(m)}
                          className="rounded p-1.5 text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <HiOutlineTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete Muse"
        description={`Delete “${pendingDelete?.name}”? This cannot be undone.`}
      />
    </div>
  );
}
