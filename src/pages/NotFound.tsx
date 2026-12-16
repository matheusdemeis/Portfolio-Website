import { Link } from 'react-router-dom';

export default function NotFound() {
  return <><p className="eyebrow">404 · Page not found</p><h1>This page could not be found.</h1><p className="mb-6">Explore the projects from the portfolio homepage.</p><Link to="/">Back to portfolio</Link></>;
}
