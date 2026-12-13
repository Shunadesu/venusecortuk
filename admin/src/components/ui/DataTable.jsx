export default function DataTable({ columns, rows, keyField = 'id', empty, className = '' }) {
  return (
    <div className={`overflow-x-auto rounded-xl border border-ink-line bg-white shadow-card ${className}`}>
      <table className="w-full min-w-[640px] border-collapse">
        <thead>
          <tr className="border-b border-ink-line bg-cream-100">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted ${col.headerClassName || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-line/70">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-ink-muted">
                {empty || 'No data.'}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={row[keyField] ?? i} className="transition-colors hover:bg-cream-50">
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 py-3 align-middle text-sm text-ink ${col.className || ''}`}>
                    {col.render ? col.render(row, i) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
