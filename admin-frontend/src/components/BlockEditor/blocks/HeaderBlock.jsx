import React from 'react';

export default function HeaderBlock({ data, onChange }) {
  return (
    <div className="flex gap-3 items-start">
      <select
        value={data.level || 2}
        onChange={(e) => onChange({ ...data, level: Number(e.target.value) })}
        className="border border-black/10 rounded-md px-2 py-2 text-xs font-mono focus-ring"
      >
        {[1, 2, 3, 4].map((lvl) => (
          <option key={lvl} value={lvl}>
            H{lvl}
          </option>
        ))}
      </select>
      <input
        value={data.text || ''}
        onChange={(e) => onChange({ ...data, text: e.target.value })}
        placeholder="Heading text"
        className="flex-1 border border-black/10 rounded-md px-3 py-2 text-sm font-medium focus-ring"
      />
    </div>
  );
}
