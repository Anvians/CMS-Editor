import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice.js';

export default function Sidebar({ active }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col justify-between bg-slate-950 text-white/90 min-h-screen px-5 py-6">
      <div>
        <div className="flex items-center gap-2 mb-10 px-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-signal" />
          <span className="font-display text-lg tracking-tight">Content Desk</span>
        </div>
        <nav className="space-y-1 text-sm">
          <button
            onClick={() => navigate('/')}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors focus-ring ${
              active === 'dashboard' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Pages
          </button>
          <button
            onClick={() => navigate('/pages/new')}
            className={`w-full text-left px-3 py-2 rounded-md transition-colors focus-ring ${
              active === 'new' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            New page
          </button>
        </nav>
      </div>
      <button
        onClick={() => {
          dispatch(logout());
          navigate('/login');
        }}
        className="text-left text-sm text-white/50 hover:text-white px-3 py-2 rounded-md hover:bg-white/5 transition-colors focus-ring"
      >
        Sign out
      </button>
    </aside>
  );
}
