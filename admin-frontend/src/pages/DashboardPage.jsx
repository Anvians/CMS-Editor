import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { fetchPages, deletePage } from '../store/pagesSlice.js';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, isLoading, error } = useSelector((s) => s.pages);
  const admin = useSelector((s) => s.auth.admin);

  useEffect(() => {
    dispatch(fetchPages());
  }, [dispatch]);

  const handleDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
      dispatch(deletePage(id));
    }
  };

  return (
    <div className="flex">
      <Sidebar active="dashboard" />
      <main className="flex-1 px-6 py-8 md:px-10 md:py-10 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-ink">Pages</h1>
            <p className="text-sm text-ink/50 mt-1">
              {admin ? `Signed in as ${admin.username}` : 'Manage dynamic content pages'}
            </p>
          </div>
          <Link
            to="/pages/new"
            className="bg-ink text-white text-sm font-medium rounded-md px-4 py-2 hover:bg-black transition-colors focus-ring"
          >
            + New page
          </Link>
        </div>

        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2 mb-4">
            {error}
          </div>
        )}

        {isLoading ? (
          <p className="text-sm text-ink/40">Loading…</p>
        ) : list.length === 0 ? (
          <div className="border border-dashed border-black/15 rounded-xl p-10 text-center">
            <p className="text-sm text-ink/50 mb-3">No pages yet.</p>
            <Link to="/pages/new" className="text-sm text-signal font-medium hover:underline">
              Create your first page
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-black/5 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/5 text-left text-xs uppercase tracking-wide text-ink/40">
                  <th className="px-5 py-3 font-medium">Title</th>
                  <th className="px-5 py-3 font-medium">Slug</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Updated</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((page) => (
                  <tr key={page._id} className="border-b border-black/5 last:border-0 hover:bg-black/[0.02]">
                    <td className="px-5 py-3 font-medium text-ink">{page.title}</td>
                    <td className="px-5 py-3 font-mono text-xs text-ink/50">/{page.slug}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          page.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {page.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-ink/50">{new Date(page.updatedAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3 text-right space-x-3">
                      <button
                        onClick={() => navigate(`/pages/${page._id}`)}
                        className="text-signal hover:underline focus-ring"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(page._id, page.title)}
                        className="text-clay hover:underline focus-ring"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
