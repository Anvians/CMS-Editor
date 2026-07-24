import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function EquationBlock({ data, onChange }) {
  const displayMode = !!data.displayMode;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-1.5 text-xs text-ink/50">
          <input
            type="checkbox"
            checked={displayMode}
            onChange={(e) => onChange({ ...data, displayMode: e.target.checked })}
            className="rounded focus-ring"
          />
          Block display (own line)
        </label>
      </div>
      <input
        value={data.equation || ''}
        onChange={(e) => onChange({ ...data, equation: e.target.value })}
        placeholder="LaTeX, e.g. E = mc^2"
        className="w-full border border-black/10 rounded-md px-3 py-2 text-sm font-mono focus-ring"
      />
      <div className="border border-black/5 bg-[#F6F5F2] rounded-md p-3 overflow-x-auto min-h-[2.5rem] flex items-center">
        {data.equation ? (
          <ErrorBoundaryMath equation={data.equation} displayMode={displayMode} />
        ) : (
          <span className="text-xs text-ink/30">Preview will appear here</span>
        )}
      </div>
    </div>
  );
}

// KaTeX throws on invalid syntax; keep a partial render from crashing the whole editor.
class ErrorBoundaryMath extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps) {
    if (prevProps.equation !== this.props.equation && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) {
      return <span className="text-xs text-clay">Invalid LaTeX syntax</span>;
    }
    return this.props.displayMode ? (
      <BlockMath math={this.props.equation} />
    ) : (
      <InlineMath math={this.props.equation} />
    );
  }
}
