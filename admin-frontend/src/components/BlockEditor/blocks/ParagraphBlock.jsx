import React from 'react';

export default function ParagraphBlock({ data, onChange }) {
  return (
    <textarea
      value={data.text || ''}
      onChange={(e) => onChange({ ...data, text: e.target.value })}
      placeholder="Write a paragraph…"
      rows={3}
      className="w-full border border-black/10 rounded-md px-3 py-2 text-sm leading-relaxed focus-ring resize-y"
    />
  );
}
