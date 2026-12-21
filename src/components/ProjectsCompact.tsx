import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/featuredProjects';
import type { Project } from '../types';
import ProjectMedia from './ProjectMedia';

export default function ProjectsCompact({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {featuredProjects.map((feature, index) => {
        const project = projects.find(item => item.slug === feature.slug);
        if (!project) return null;
        return (
          <article key={project.id} className={`project-card project-${project.slug.toLowerCase()}`} aria-labelledby={`project-${project.slug}`}>
            <Link to={`/projects/${project.slug}`} className="project-detail-link" aria-labelledby={`project-${project.slug}`}>
              <ProjectMedia src={feature.image} alt={feature.alt} priority={index === 0} sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 899px) calc((100vw - 88px) / 2), (max-width: 1199px) calc((100vw - 128px) / 3), 347px" />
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
