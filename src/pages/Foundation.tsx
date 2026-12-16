import { Link } from 'react-router-dom';
import { portfolio } from '../content/portfolio';

export default function Foundation() {
  return (
    <>
      <p className="eyebrow">{portfolio.profile.name} / Portfolio</p>
      <h1>OFF-PISTE</h1>
      <p className="text-xl">An interactive snowboarding portfolio, in development.</p>
      <p className="mt-4">{portfolio.profile.summary}</p>
      <section aria-labelledby="status" className="mt-12">
        <h2 id="status">Base camp</h2>
        <p>The foundation is ready. The mountain experience is coming next.</p>
      </section>
      <nav aria-label="Projects" className="mt-12">
        <h2>Projects</h2>
        <ul className="space-y-3">
          {portfolio.projects.map(project => (
            <li key={project.slug}><Link to={`/projects/${project.slug}`}>{project.brand.name}</Link></li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Professional links" className="mt-12 flex flex-wrap gap-6">
        {portfolio.socialLinks.map(link => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        ))}
      </nav>
    </>
  );
}
