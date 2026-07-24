import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const HEADER_STYLES = {
  1: 'text-4xl font-display font-semibold tracking-tight text-ink mt-10 mb-4',
  2: 'text-3xl font-display font-semibold tracking-tight text-ink mt-9 mb-3',
  3: 'text-2xl font-display font-semibold tracking-tight text-ink mt-8 mb-3',
  4: 'text-xl font-display font-semibold tracking-tight text-ink mt-6 mb-2',
};

// Renders a page's ordered block array. Each block's "type" determines how
// its "data" payload is interpreted and displayed.
export default function BlockRenderer({ blocks = [] }) {
  const sortedBlocks = [...blocks].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-1">
      {sortedBlocks.map((block, i) => {
        const key = block._id || i;

        switch (block.type) {
          case 'header': {
            const level = block.data.level || 2;
            const className = HEADER_STYLES[level] || HEADER_STYLES[2];
            return (
              <div key={key} className={className}>
                {block.data.text}
              </div>
            );
          }

          case 'paragraph':
            return (
              <p key={key} className="text-base leading-7 text-ink/80 mb-4">
                {block.data.text}
              </p>
            );

          case 'list': {
            const ListTag = block.data.style === 'number' ? 'ol' : 'ul';
            const listClass =
              block.data.style === 'number'
                ? 'list-decimal pl-6 space-y-1.5 text-ink/80 mb-4'
                : 'list-disc pl-6 space-y-1.5 text-ink/80 mb-4';
            return (
              <ListTag key={key} className={listClass}>
                {(block.data.items || []).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ListTag>
            );
          }

          case 'equation': {
            const { equation, displayMode } = block.data;
            if (!equation) return null;
            return (
              <div key={key} className="my-6 p-4 bg-black/[0.02] rounded-lg overflow-x-auto">
                {displayMode ? (
                  <SafeMath equation={equation} displayMode />
                ) : (
                  <p className="flex items-center gap-2">
                    <span className="text-xs text-ink/40 font-mono uppercase">Formula</span>
                    <SafeMath equation={equation} />
                  </p>
                )}
              </div>
            );
          }

          case 'table': {
            const { headers = [], rows = [] } = block.data;
            return (
              <div key={key} className="overflow-x-auto my-6 border border-black/10 rounded-lg">
                <table className="min-w-full divide-y divide-black/10">
                  <thead className="bg-black/[0.02]">
                    <tr>
                      {headers.map((header, idx) => (
                        <th
                          key={idx}
                          className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink/50"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 bg-white">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="whitespace-nowrap px-5 py-3 text-sm text-ink/80">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          default:
            return (
              <div key={key} className="p-3 bg-amber-50 text-amber-800 text-xs rounded border border-amber-100">
                Unknown content block type: {block.type}
              </div>
            );
        }
      })}
    </div>
  );
}

// KaTeX throws on malformed LaTeX; contain that so one bad equation
// doesn't take down the rest of the page render.
class SafeMath extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <span className="text-xs text-clay">Could not render formula</span>;
    }
    return this.props.displayMode ? (
      <BlockMath math={this.props.equation} />
    ) : (
      <InlineMath math={this.props.equation} />
    );
  }
}
