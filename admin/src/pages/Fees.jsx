import { useEffect, useState } from 'react';
import { HiOutlineSave, HiOutlinePlus, HiOutlineTrash, HiOutlineCurrencyEuro } from 'react-icons/hi';
import api from '../api/axios';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { toast } from '../components/ui/Toast';

const TIERS = [
  { key: 'sweet', label: 'Sweet' },
  { key: 'premium', label: 'Premium' },
  { key: 'excellente', label: 'Excellente' },
  { key: 'elite', label: 'Elite' },
];

const DEFAULT_ROWS = [
  { durationKey: '2h', label: '2 Hours', sweet: 800, premium: 1000, excellente: 1200, elite: 1500 },
  { durationKey: '3h', label: '3 Hours', sweet: 1100, premium: 1400, excellente: 1600, elite: 2000 },
  { durationKey: '4h', label: '4 Hours', sweet: 1400, premium: 1800, excellente: 2000, elite: 2500 },
  { durationKey: '6h', label: '6 Hours', sweet: 1900, premium: 2400, excellente: 2700, elite: 3200 },
  { durationKey: '8h', label: '8 Hours', sweet: 2400, premium: 3000, excellente: 3400, elite: 4000 },
  { durationKey: '12h', label: '12 Hours', sweet: 2600, premium: 3200, excellente: 3600, elite: 4200 },
  { durationKey: '18h', label: '18 Hours', sweet: 2650, premium: 3300, excellente: 3700, elite: 4300 },
  { durationKey: '1day', label: 'One Day (up to 24h)', sweet: 2700, premium: 3200, excellente: 3400, elite: 3500 },
  { durationKey: '2days', label: 'Two Days (up to 48h)', sweet: 3800, premium: 4600, excellente: 5200, elite: 5500 },
  { durationKey: 'additional_day', label: 'Each additional Day', sweet: 1100, premium: 1400, excellente: 1800, elite: 2000 },
];

const emptyRow = () => ({ durationKey: '', label: '', sweet: 0, premium: 0, excellente: 0, elite: 0 });

export default function Fees() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get('/admin/fees')
      .then(({ data }) => setRows(Array.isArray(data) && data.length > 0 ? data : DEFAULT_ROWS))
      .catch(() => setRows(DEFAULT_ROWS))
      .finally(() => setLoading(false));
  }, []);

  const updateRow = (index, field, value) => {
    setRows((prev) => {
      const next = [...prev];
      const row = { ...(next[index] || emptyRow()), [field]: value };
      if (TIERS.some((t) => t.key === field)) row[field] = Number(value) || 0;
      next[index] = row;
      return next;
    });
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);
  const removeRow = (index) => setRows((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/admin/fees', { rows });
      toast('Fees saved.');
    } catch (err) {
      toast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Fees"
        description="Shared price table by tier. Each Muse is assigned one tier; their fees are the matching column."
        actions={
          <Button variant="outline" onClick={addRow}>
            <HiOutlinePlus className="h-4 w-4" /> Add row
          </Button>
        }
      />

      {loading ? (
        <div className="h-64 animate-pulse rounded-xl bg-cream-200/70" />
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="overflow-x-auto rounded-xl border border-ink-line bg-white shadow-card">
            <table className="w-full min-w-[760px]">
              <thead>
                <tr className="border-b border-ink-line bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  <th className="w-12 px-3 py-2.5">#</th>
                  <th className="px-3 py-2.5">Duration key</th>
                  <th className="px-3 py-2.5">Label</th>
                  {TIERS.map((t) => (
                    <th key={t.key} className="w-28 px-3 py-2.5">
                      {t.label} (€)
                    </th>
                  ))}
                  <th className="w-12 px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-line/70">
                {rows.map((row, i) => (
                  <tr key={i} className="hover:bg-cream-50">
                    <td className="px-3 py-2 text-sm text-ink-muted">{i + 1}</td>
                    <td className="px-3 py-2">
                      <input
                        value={row.durationKey ?? ''}
                        onChange={(e) => updateRow(i, 'durationKey', e.target.value)}
                        placeholder="e.g. 2h"
                        className="field field-sm"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        value={row.label ?? ''}
                        onChange={(e) => updateRow(i, 'label', e.target.value)}
                        placeholder="e.g. 2 Hours"
                        className="field field-sm"
                      />
                    </td>
                    {TIERS.map((t) => (
                      <td key={t.key} className="px-3 py-2">
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={row[t.key] ?? 0}
                          onChange={(e) => updateRow(i, t.key, e.target.value)}
                          className="field field-sm"
                        />
                      </td>
                    ))}
                    <td className="px-3 py-2">
                      <button
                        type="button"
                        onClick={() => removeRow(i)}
                        className="rounded p-1.5 text-red-600 hover:bg-red-50"
                        title="Remove row"
                      >
                        <HiOutlineTrash className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-end">
            <Button type="submit" disabled={saving} size="lg">
              <HiOutlineSave className="h-4 w-4" /> {saving ? 'Saving...' : 'Save fees'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
