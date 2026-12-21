import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/featuredProjects';
import type { Project } from '../types';

export default function ProjectsCompact({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {featuredProjects.map((feature) => {
        const project = projects.find(item => item.slug === feature.slug);
        if (!project) return null;
        return (
          <article key={project.id} className="project-card" aria-labelledby={`project-${project.slug}`}>
            <Link to={`/projects/${project.slug}`} className="project-detail-link" aria-labelledby={`project-${project.slug}`}>
              <div className="project-content">
                <div className="project-identity"><h3 id={`project-${project.slug}`}>{project.brand.name}</h3></div>
                <p>{feature.description}</p>
                <span className="project-explore">Explore project <ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
