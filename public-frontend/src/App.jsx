import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PageView from './pages/PageView.jsx';
import NotFound from './pages/NotFound.jsx';
import PagesList from './pages/PagesList.jsx';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PagesList />} />
      <Route path="/:slug" element={<PageView />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
