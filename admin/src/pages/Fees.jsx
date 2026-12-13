import { useEffect, useState } from 'react';
import { HiOutlineSave, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import api from '../api/axios';

const TIERS = ['sweet', 'premium', 'excellente', 'elite'];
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

function emptyRow() {
  return {
    durationKey: '',
    label: '',
    sweet: 0,
    premium: 0,
    excellente: 0,
    elite: 0,
  };
}

export default function Fees() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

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
      next[index] = { ...(next[index] || emptyRow()), [field]: value };
      if (field === 'sweet' || field === 'premium' || field === 'excellente' || field === 'elite') {
        next[index][field] = Number(value) || 0;
      }
      return next;
    });
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);
  const removeRow = (index) => setRows((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.put('/admin/fees', { rows });
      setMessage('Fees saved.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-gray-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-2 tracking-[0.16em] uppercase">
        Fees
      </h1>
      <p className="text-sm text-gray-600 mb-6">
        Shared price table by tier. Each muse is assigned one tier; their fees are the column below.
      </p>
      {message && (
        <p className={`text-sm mb-4 ${message.includes('saved') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
      <form onSubmit={handleSubmit} className="overflow-x-auto">
        <table className="w-full min-w-[720px] border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-gray-100 text-left text-sm font-medium text-gray-900">
            <tr>
              <th className="px-3 py-2 w-12">#</th>
              <th className="px-3 py-2">Duration key</th>
              <th className="px-3 py-2">Label</th>
              <th className="px-3 py-2 w-24">Sweet (€)</th>
              <th className="px-3 py-2 w-24">Premium (€)</th>
              <th className="px-3 py-2 w-24">Excellente (€)</th>
              <th className="px-3 py-2 w-24">Elite (€)</th>
              <th className="px-3 py-2 w-16"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row, i) => (
              <tr key={i} className="bg-white">
                <td className="px-3 py-2 text-gray-500 text-sm">{i + 1}</td>
                <td className="px-3 py-2">
                  <input
                    value={row.durationKey ?? ''}
                    onChange={(e) => updateRow(i, 'durationKey', e.target.value)}
                    placeholder="e.g. 2h"
                    className="w-full px-2 py-1.5 rounded border border-gray-300 text-gray-900 text-sm"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    value={row.label ?? ''}
                    onChange={(e) => updateRow(i, 'label', e.target.value)}
                    placeholder="e.g. 2 Hours"
                    className="w-full px-2 py-1.5 rounded border border-gray-300 text-gray-900 text-sm"
                  />
                </td>
                {TIERS.map((tier) => (
                  <td key={tier} className="px-3 py-2">
                    <input
                      type="number"
                      min={0}
                      step={50}
                      value={row[tier] ?? 0}
                      onChange={(e) => updateRow(i, tier, e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-gray-300 text-gray-900 text-sm"
                    />
                  </td>
                ))}
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => removeRow(i)}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50"
                    title="Remove row"
                  >
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={addRow}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <HiOutlinePlus className="w-5 h-5" /> Add row
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            <HiOutlineSave className="w-5 h-5" /> {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}
