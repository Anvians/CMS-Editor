import React from 'react';

export default function TableBlock({ data, onChange }) {
  const headers = data.headers && data.headers.length ? data.headers : ['Column 1', 'Column 2'];
  const rows = data.rows && data.rows.length ? data.rows : [headers.map(() => '')];

  const updateHeader = (idx, value) => {
    const next = [...headers];
    next[idx] = value;
    onChange({ ...data, headers: next, rows });
  };

  const updateCell = (rIdx, cIdx, value) => {
    const next = rows.map((row) => [...row]);
    next[rIdx][cIdx] = value;
    onChange({ ...data, headers, rows: next });
  };

  const addColumn = () => {
    const nextHeaders = [...headers, `Column ${headers.length + 1}`];
    const nextRows = rows.map((row) => [...row, '']);
    onChange({ ...data, headers: nextHeaders, rows: nextRows });
  };

  const removeColumn = (idx) => {
    if (headers.length <= 1) return;
    const nextHeaders = headers.filter((_, i) => i !== idx);
    const nextRows = rows.map((row) => row.filter((_, i) => i !== idx));
    onChange({ ...data, headers: nextHeaders, rows: nextRows });
  };

  const addRow = () => onChange({ ...data, headers, rows: [...rows, headers.map(() => '')] });

  const removeRow = (idx) => {
    const next = rows.filter((_, i) => i !== idx);
    onChange({ ...data, headers, rows: next.length ? next : [headers.map(() => '')] });
  };

  return (
    <div className="space-y-2 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {headers.map((h, idx) => (
              <th key={idx} className="p-1">
                <div className="flex items-center gap-1">
                  <input
                    value={h}
                    onChange={(e) => updateHeader(idx, e.target.value)}
                    className="w-full border border-black/10 rounded-md px-2 py-1.5 text-xs font-semibold uppercase tracking-wide focus-ring"
                  />
                  <button
                    type="button"
                    onClick={() => removeColumn(idx)}
                    className="text-ink/30 hover:text-clay text-xs px-1 focus-ring"
                    aria-label="Remove column"
                  >
                    ✕
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="p-1">
                  <input
                    value={cell}
                    onChange={(e) => updateCell(rIdx, cIdx, e.target.value)}
                    className="w-full border border-black/10 rounded-md px-2 py-1.5 text-sm focus-ring"
                  />
                </td>
              ))}
              <td className="p-1">
                <button
                  type="button"
                  onClick={() => removeRow(rIdx)}
                  className="text-ink/30 hover:text-clay text-xs px-1 focus-ring"
                  aria-label="Remove row"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex gap-3">
        <button type="button" onClick={addColumn} className="text-xs text-signal font-medium hover:underline focus-ring">
          + Add column
        </button>
        <button type="button" onClick={addRow} className="text-xs text-signal font-medium hover:underline focus-ring">
          + Add row
        </button>
      </div>
    </div>
  );
}
