import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api.js';
import BlockRenderer from '../components/BlockRenderer.jsx';
import NotFound from './NotFound.jsx';


export default function PageView({ slug: fixedSlug }) {
  const params = useParams();
  const slug = fixedSlug || params.slug;

  const [page, setPage] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready | notfound | error

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    const loadPage = (targetSlug) =>
      api.get(`/public/pages/${targetSlug}`).then((res) => {
        if (cancelled) return;
        setPage(res.data.page);
        setStatus('ready');
      });

    loadPage(slug)
      .catch((err) => {
        if (cancelled) return;

        if (err.response && err.response.status === 404 && slug === 'home') {
          api
            .get('/public/pages')
            .then((res) => {
              if (cancelled) return;
              const fallbackPage = res.data.pages?.[0];
              if (!fallbackPage) {
                setStatus('notfound');
                return;
              }

              return loadPage(fallbackPage.slug);
            })
            .catch(() => {
              if (!cancelled) setStatus('notfound');
            });
          return;
        }

        if (err.response && err.response.status === 404) {
          setStatus('notfound');
        } else {
          setStatus('error');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-ink/40">Loading…</p>
      </div>
    );
  }

  if (status === 'notfound') return <NotFound />;

  if (status === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl text-ink mb-2">Something went wrong</h1>
          <p className="text-sm text-ink/50">Could not reach the content server. Please try again shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <article className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-8 pb-8 border-b border-black/5">
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink">
            {page.title}
          </h1>
        </header>
        <BlockRenderer blocks={page.blocks} />
      </article>
    </main>
  );
}
