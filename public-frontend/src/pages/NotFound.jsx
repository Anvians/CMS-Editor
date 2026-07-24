import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-3">404</p>
        <h1 className="font-display text-3xl text-ink mb-3">Page not found</h1>
        <p className="text-sm text-ink/50 mb-6">This page doesn't exist or hasn't been published yet.</p>
        <Link to="/" className="text-sm text-signal font-medium hover:underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
