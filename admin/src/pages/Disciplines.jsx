import { useEffect, useState } from 'react';
import { HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineBookOpen } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Field, { Checkbox, Textarea } from '../components/ui/Field';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

const EMPTY_FORM = {
  slug: '',
  title: '',
  pronunciation: '',
  partOfSpeech: '',
  definition: '',
  description: '',
  includes: '',
  order: 0,
  visible: true,
};

export default function Disciplines() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get('/admin/disciplines')
      .then(({ data }) => setList(data ?? []))
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  const openCreate = () => {
    setEditing('new');
    setForm({ ...EMPTY_FORM, order: list.length });
  };

  const openEdit = (d) => {
    setEditing(d._id);
    setForm({
      slug: d.slug ?? '',
      title: d.title ?? '',
      pronunciation: d.pronunciation ?? '',
      partOfSpeech: d.partOfSpeech ?? '',
      definition: d.definition ?? '',
      description: d.description ?? '',
      includes: Array.isArray(d.includes) ? d.includes.join('\n') : d.includes ?? '',
      order: d.order ?? 0,
      visible: d.visible !== false,
    });
  };

  const closeModal = () => setEditing(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      includes: form.includes ? form.includes.split('\n').map((s) => s.trim()).filter(Boolean) : [],
    };
    try {
      if (editing === 'new') {
        await api.post('/admin/disciplines', payload);
        toast('Discipline created.');
      } else {
        await api.put(`/admin/disciplines/${editing}`, payload);
        toast('Discipline updated.');
      }
      closeModal();
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Request failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/disciplines/${pendingDelete._id}`);
      toast('Discipline deleted.');
      setPendingDelete(null);
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Disciplines"
        description="The three practices of the House: Kink, Somatics and Femme, with the words that describe them."
        actions={
          <Button onClick={openCreate}>
            <HiOutlinePlus className="h-4 w-4" /> Add Discipline
          </Button>
        }
      />

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-cream-200/70" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="rounded-xl border border-ink-line bg-white shadow-card">
          <EmptyState
            icon={HiOutlineBookOpen}
            title="No disciplines yet"
            description="Create Kink, Somatics and Femme to start."
            action={<Button onClick={openCreate}>Add Discipline</Button>}
          />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-ink-line bg-white shadow-card">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                <th className="w-12 px-4 py-2.5">#</th>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">Slug</th>
                <th className="px-4 py-2.5">Pronunciation</th>
                <th className="max-w-[240px] px-4 py-2.5">Definition</th>
                <th className="w-24 px-4 py-2.5 text-center">Visible</th>
                <th className="w-24 px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-line/70">
              {list.map((d) => (
                <tr key={d._id} className="transition-colors hover:bg-cream-50">
                  <td className="px-4 py-3 text-sm tabular-nums text-ink-muted">{d.order ?? 0}</td>
                  <td className="px-4 py-3 font-medium text-ink">{d.title}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{d.slug}</td>
                  <td className="px-4 py-3 text-sm text-ink-soft">{d.pronunciation || '–'}</td>
                  <td className="max-w-[240px] truncate px-4 py-3 text-sm text-ink-muted" title={d.definition || ''}>
                    {d.definition || '–'}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge tone={d.visible !== false ? 'green' : 'neutral'}>{d.visible !== false ? 'On' : 'Off'}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(d)}
                        className="rounded p-1.5 text-ink-soft hover:bg-cream-200"
                        title="Edit"
                      >
                        <HiOutlinePencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(d)}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <HiOutlineTrash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={editing !== null}
        onClose={closeModal}
        title={editing === 'new' ? 'Add Discipline' : 'Edit Discipline'}
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" form="discipline-form" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        }
      >
        <form id="discipline-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Name / Title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Kink"
              required
            />
            <Field
              label="Slug"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              placeholder="e.g. kink"
              hint="Lowercase, no spaces."
            />
            <Field
              label="Pronunciation"
              value={form.pronunciation}
              onChange={(e) => setForm((f) => ({ ...f, pronunciation: e.target.value }))}
              placeholder="e.g. /kɪŋk/"
            />
            <Field
              label="Part of speech"
              value={form.partOfSpeech}
              onChange={(e) => setForm((f) => ({ ...f, partOfSpeech: e.target.value }))}
              placeholder="e.g. noun"
            />
          </div>
          <Field
            label="Definition (short, one line)"
            value={form.definition}
            onChange={(e) => setForm((f) => ({ ...f, definition: e.target.value }))}
            placeholder="e.g. A form of sexual behavior involving unusual or unconventional practices."
          />
          <Textarea
            label="Description (extended / philosophy)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={4}
            placeholder="We view kink as a disciplined exploration of power, sensation, and inner truth..."
          />
          <Textarea
            label="Includes (one per line)"
            value={form.includes}
            onChange={(e) => setForm((f) => ({ ...f, includes: e.target.value }))}
            rows={5}
            hint="One per line, e.g. dominance or submission, sensory play, role exploration."
            placeholder={'dominance or submission\nsensory play\nrestraint and rope work'}
          />
          <div className="flex flex-wrap items-end gap-6">
            <Field
              label="Order"
              type="number"
              min={0}
              value={form.order}
              onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
              className="w-28"
            />
            <Checkbox
              label="Visible on site"
              checked={form.visible}
              onChange={(e) => setForm((f) => ({ ...f, visible: e.target.checked }))}
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!pendingDelete}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete Discipline"
        description={`Delete “${pendingDelete?.title}”? Muses linked to it will lose this tag.`}
      />
    </div>
  );
}
