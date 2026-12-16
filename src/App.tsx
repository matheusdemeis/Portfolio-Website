import { Routes, Route, Navigate } from 'react-router-dom';
import Foundation from './pages/Foundation';
import ProjectPlaceholder from './pages/ProjectPlaceholder';
import NotFound from './pages/NotFound';
import RouteEffects from './components/RouteEffects';

export default function App() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route caseSensitive path="/" element={<Foundation />} />
          <Route caseSensitive path="/projects" element={<Navigate to="/" replace />} />
          <Route caseSensitive path="/projects/:slug" element={<ProjectPlaceholder />} />
          <Route caseSensitive path="*" element={<NotFound />} />
        </Routes>
      </main>
      <RouteEffects />
    </div>
  );
}
