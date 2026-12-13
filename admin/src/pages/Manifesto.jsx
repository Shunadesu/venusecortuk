import { useEffect, useState } from 'react';
import { HiOutlinePencil, HiOutlineTrash, HiOutlinePlus, HiOutlineEye, HiOutlineEyeOff, HiOutlineDocumentText } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Field, { Checkbox, Textarea } from '../components/ui/Field';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import { toast } from '../components/ui/Toast';

const EMPTY_FORM = { number: '', text: '', visible: true };

export default function Manifesto() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | index
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get('/admin/manifesto')
      .then(({ data }) => setItems(data?.items ?? []))
      .catch((err) => toast(err.response?.data?.message || 'Load failed', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  const openCreate = () => {
    setEditing('new');
    setForm({ ...EMPTY_FORM, number: String(items.length + 1) });
  };

  const openEdit = (item, index) => {
    setEditing(index);
    setForm({ number: item.number ?? '', text: item.text ?? '', visible: item.visible !== false });
  };

  const closeModal = () => setEditing(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.number.trim() || !form.text.trim()) {
      toast('Number and text are required', 'error');
      return;
    }
    setSaving(true);
    try {
      const payload = { number: form.number.trim(), text: form.text.trim(), visible: form.visible };
      if (editing === 'new') {
        await api.post('/admin/manifesto', payload);
        toast('Item added.');
      } else {
        await api.put(`/admin/manifesto/${editing}`, payload);
        toast('Item updated.');
      }
      closeModal();
      load();
    } catch (err) {
      toast(err.response?.data?.message || 'Request failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleVisible = async (item, index) => {
    const next = item.visible === false;
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, visible: next } : it)));
    try {
      await api.put(`/admin/manifesto/${index}`, { visible: next });
    } catch (err) {
      toast(err.response?.data?.message || 'Update failed', 'error');
      load();
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/manifesto/${pendingDelete}`);
      toast('Item deleted.');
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
        title="Manifesto"
        description="The principles of the House, in order. Hidden items stay in the admin but are not shown on the site."
        actions={
          <Button onClick={openCreate}>
            <HiOutlinePlus className="h-4 w-4" /> Add item
          </Button>
        }
      />

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-xl bg-cream-200/70" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-ink-line bg-white shadow-card">
          <EmptyState
            icon={HiOutlineDocumentText}
            title="No manifesto items"
            description="Add the first principle to publish it on the site."
            action={<Button onClick={openCreate}>Add item</Button>}
          />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-ink-line bg-white shadow-card">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                <th className="w-16 px-4 py-2.5">No.</th>
                <th className="px-4 py-2.5">Text</th>
                <th className="w-28 px-4 py-2.5 text-center">Visible</th>
                <th className="w-28 px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-line/70">
              {items.map((item, i) => {
                const visible = item.visible !== false;
                return (
                  <tr key={i} className={`transition-colors hover:bg-cream-50 ${visible ? '' : 'opacity-60'}`}>
                    <td className="whitespace-nowrap px-4 py-3 font-serif text-lg text-ink">{item.number}</td>
                    <td className="max-w-[520px] px-4 py-3">
                      <p className="line-clamp-2 text-sm text-ink-soft" title={item.text}>
                        {item.text}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button type="button" onClick={() => toggleVisible(item, i)}>
                        <Badge tone={visible ? 'green' : 'neutral'}>
                          {visible ? <HiOutlineEye className="h-3 w-3" /> : <HiOutlineEyeOff className="h-3 w-3" />}
                          {visible ? 'On' : 'Off'}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(item, i)}
                          className="rounded p-1.5 text-ink-soft hover:bg-cream-200"
                          title="Edit"
                        >
                          <HiOutlinePencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(i)}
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

      <Modal
        open={editing !== null}
        onClose={closeModal}
        title={editing === 'new' ? 'Add manifesto item' : 'Edit manifesto item'}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" form="manifesto-form" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        }
      >
        <form id="manifesto-form" onSubmit={handleSubmit} className="space-y-4">
          <Field
            label="Number / Label"
            value={form.number}
            onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
            placeholder="I, II, III..."
            required
          />
          <Textarea
            label="Text"
            value={form.text}
            onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
            rows={5}
            placeholder="Manifesto text..."
            required
          />
          <Checkbox
            label="Visible on site"
            checked={form.visible}
            onChange={(e) => setForm((f) => ({ ...f, visible: e.target.checked }))}
          />
        </form>
      </Modal>

      <ConfirmDialog
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete manifesto item"
        description="This item will be removed permanently."
      />
    </div>
  );
}
