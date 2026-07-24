import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';

export default function PagesList() {
  const [pages, setPages] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    api
      .get('/public/pages')
      .then((res) => {
        setPages(res.data.pages);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-ink/40">Loading…</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink mb-8">
          All pages
        </h1>
        {pages.length === 0 ? (
          <p className="text-sm text-ink/50">No published pages yet.</p>
        ) : (
          <ul className="divide-y divide-black/5 border-t border-b border-black/5">
            {pages.map((p) => (
              <li key={p._id}>
                <Link
                  to={`/${p.slug}`}
                  className="flex items-center justify-between py-4 hover:bg-black/[0.02] px-2 -mx-2 rounded-md transition-colors"
                >
                  <span className="font-medium text-ink">{p.title}</span>
                  <span className="text-xs font-mono text-ink/40">/{p.slug}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}