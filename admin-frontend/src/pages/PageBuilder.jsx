import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import BlockEditor from '../components/BlockEditor/BlockEditor.jsx';
import { fetchPageById, createPage, updatePage, clearCurrentPage } from '../store/pagesSlice.js';

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

export default function PageBuilder({ mode }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, isLoading, error } = useSelector((s) => s.pages);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState('draft');
  const [blocks, setBlocks] = useState([]);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved

  useEffect(() => {
    if (mode === 'edit' && id) {
      dispatch(fetchPageById(id));
    }
    return () => dispatch(clearCurrentPage());
  }, [mode, id, dispatch]);

  useEffect(() => {
    if (mode === 'edit' && current) {
      setTitle(current.title);
      setSlug(current.slug);
      setStatus(current.status);
      setBlocks(current.blocks.map(({ type, data }) => ({ type, data })));
      setSlugTouched(true);
    }
  }, [mode, current]);

  const handleTitleChange = (value) => {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  };

  const handleSubmit = async (e, publishStatus) => {
    e.preventDefault();
    setSaveState('saving');
    const payload = { title, slug, status: publishStatus || status, blocks };

    const action =
      mode === 'create' ? await dispatch(createPage(payload)) : await dispatch(updatePage({ id, payload }));

    const succeeded = mode === 'create' ? createPage.fulfilled.match(action) : updatePage.fulfilled.match(action);

    if (succeeded) {
      setSaveState('saved');
      if (mode === 'create') {
        navigate(`/pages/${action.payload._id}`, { replace: true });
      } else {
        setStatus(action.payload.status);
        setTimeout(() => setSaveState('idle'), 1500);
      }
    } else {
      setSaveState('idle');
    }
  };

  if (mode === 'edit' && isLoading && !current) {
    return (
      <div className="flex">
        <Sidebar />
        <main className="flex-1 px-10 py-10 text-sm text-ink/40">Loading page…</main>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar active="new" />
      <main className="flex-1 px-6 py-8 md:px-10 md:py-10 max-w-3xl">
        <Link to="/" className="text-xs text-ink/40 hover:text-ink mb-4 inline-block focus-ring">
          ← Back to pages
        </Link>

        <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
          <div>
            <h1 className="font-display text-2xl text-ink mb-1">
              {mode === 'create' ? 'New page' : 'Edit page'}
            </h1>
            <p className="text-sm text-ink/50">Build the page from structured content blocks.</p>
          </div>

          {error && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">{error}</div>
          )}

          <div className="bg-white border border-black/5 rounded-xl p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink/60 mb-1.5">Title</label>
              <input
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full border border-black/10 rounded-md px-3 py-2 text-sm focus-ring"
                placeholder="Page title"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink/60 mb-1.5">Slug</label>
              <div className="flex items-center gap-1 border border-black/10 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-signal">
                <span className="text-sm text-ink/30 font-mono">/</span>
                <input
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  className="flex-1 text-sm font-mono outline-none"
                  placeholder="page-slug"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-ink/60">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border border-black/10 rounded-md px-2 py-1.5 text-xs font-mono focus-ring"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-ink/40 mb-3">Content blocks</h2>
            <BlockEditor blocks={blocks} onChange={setBlocks} />
          </div>

          <div className="flex items-center gap-3 pt-2 pb-10">
            <button
              type="submit"
              disabled={saveState === 'saving'}
              className="bg-ink text-white text-sm font-medium rounded-md px-5 py-2.5 hover:bg-black transition-colors disabled:opacity-50 focus-ring"
            >
              {saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved ✓' : 'Save page'}
            </button>
            {status !== 'published' && (
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'published')}
                disabled={saveState === 'saving'}
                className="text-sm font-medium text-signal hover:underline disabled:opacity-50 focus-ring"
              >
                Save & publish
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}
