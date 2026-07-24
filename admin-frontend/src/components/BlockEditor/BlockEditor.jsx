import React from 'react';
import HeaderBlock from './blocks/HeaderBlock.jsx';
import ParagraphBlock from './blocks/ParagraphBlock.jsx';
import ListBlock from './blocks/ListBlock.jsx';
import TableBlock from './blocks/TableBlock.jsx';
import EquationBlock from './blocks/EquationBlock.jsx';

const BLOCK_DEFAULTS = {
  header: { text: '', level: 2 },
  paragraph: { text: '' },
  list: { style: 'bullet', items: [''] },
  table: { headers: ['Column 1', 'Column 2'], rows: [['', '']] },
  equation: { equation: '', displayMode: true },
};

const BLOCK_LABELS = {
  header: 'Heading',
  paragraph: 'Paragraph',
  list: 'List',
  table: 'Table',
  equation: 'Equation',
};

const BLOCK_COMPONENTS = {
  header: HeaderBlock,
  paragraph: ParagraphBlock,
  list: ListBlock,
  table: TableBlock,
  equation: EquationBlock,
};

// Block-based content editor. Produces an array of { type, data, order }
// objects matching the backend's Page.blocks schema.
export default function BlockEditor({ blocks, onChange }) {
  const addBlock = (type) => {
    onChange([...blocks, { type, data: { ...BLOCK_DEFAULTS[type] } }]);
  };

  const updateBlockData = (idx, data) => {
    const next = [...blocks];
    next[idx] = { ...next[idx], data };
    onChange(next);
  };

  const removeBlock = (idx) => {
    onChange(blocks.filter((_, i) => i !== idx));
  };

  const moveBlock = (idx, direction) => {
    const target = idx + direction;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {blocks.length === 0 && (
        <div className="border border-dashed border-black/15 rounded-xl p-8 text-center text-sm text-ink/40">
          No content blocks yet. Add one below.
        </div>
      )}

      {blocks.map((block, idx) => {
        const Component = BLOCK_COMPONENTS[block.type];
        if (!Component) return null;
        return (
          <div key={idx} className="bg-white border border-black/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono uppercase tracking-wide text-ink/40">
                {BLOCK_LABELS[block.type]}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveBlock(idx, -1)}
                  disabled={idx === 0}
                  className="text-xs text-ink/40 hover:text-ink disabled:opacity-20 px-1.5 focus-ring"
                  aria-label="Move up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveBlock(idx, 1)}
                  disabled={idx === blocks.length - 1}
                  className="text-xs text-ink/40 hover:text-ink disabled:opacity-20 px-1.5 focus-ring"
                  aria-label="Move down"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(idx)}
                  className="text-xs text-clay hover:underline px-1.5 focus-ring"
                >
                  Remove
                </button>
              </div>
            </div>
            <Component data={block.data} onChange={(data) => updateBlockData(idx, data)} />
          </div>
        );
      })}

      <div className="flex flex-wrap gap-2 pt-2">
        {Object.keys(BLOCK_LABELS).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => addBlock(type)}
            className="text-xs font-medium border border-black/10 rounded-md px-3 py-1.5 text-ink/70 hover:border-signal hover:text-signal transition-colors focus-ring"
          >
            + {BLOCK_LABELS[type]}
          </button>
        ))}
      </div>
    </div>
  );
}
