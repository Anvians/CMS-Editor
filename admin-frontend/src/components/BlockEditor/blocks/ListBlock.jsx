import React from 'react';

export default function ListBlock({ data, onChange }) {
  const items = data.items && data.items.length ? data.items : [''];

  const updateItem = (idx, value) => {
    const next = [...items];
    next[idx] = value;
    onChange({ ...data, items: next });
  };

  const addItem = () => onChange({ ...data, items: [...items, ''] });

  const removeItem = (idx) => {
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...data, items: next.length ? next : [''] });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label className="text-xs text-ink/50">Style</label>
        <select
          value={data.style || 'bullet'}
          onChange={(e) => onChange({ ...data, style: e.target.value })}
          className="border border-black/10 rounded-md px-2 py-1 text-xs font-mono focus-ring"
        >
          <option value="bullet">Bullet</option>
          <option value="number">Numbered</option>
        </select>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="text-xs text-ink/30 w-4 shrink-0">{data.style === 'number' ? `${idx + 1}.` : '•'}</span>
          <input
            value={item}
            onChange={(e) => updateItem(idx, e.target.value)}
            placeholder="List item"
            className="flex-1 border border-black/10 rounded-md px-3 py-1.5 text-sm focus-ring"
          />
          <button
            type="button"
            onClick={() => removeItem(idx)}
            className="text-ink/30 hover:text-clay text-xs px-1 focus-ring"
            aria-label="Remove item"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="text-xs text-signal font-medium hover:underline focus-ring"
      >
        + Add item
      </button>
    </div>
  );
}
