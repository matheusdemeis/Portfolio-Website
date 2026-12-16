import { Link, useParams } from 'react-router-dom';
import { projects } from '../content/projects';
import NotFound from './NotFound';

/** Keeps established URLs usable while the new presentation is developed. */
export default function ProjectPlaceholder() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <NotFound />;
  return (
    <>
      <Link to="/">Back to portfolio</Link>
      <p className="eyebrow mt-12">{project.role} / {project.year}</p>
      <h1>{project.brand.name}</h1>
      <p>{project.description}</p>
      <p className="my-8">This project’s new presentation is in development.</p>
      <a href={project.link} target="_blank" rel="noopener noreferrer">Explore the code</a>
    </>
  );
}
