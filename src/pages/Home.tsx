import { ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import About from '../components/About';
import ProjectsCompact from '../components/ProjectsCompact';
import Section from '../components/Section';
import { projects } from '../data/projects';
import { socialLinks } from '../data/socialLinks';

export default function Home() {
  return (
    <div className="homepage">
      <a className="skip-link" href="#projects">Skip to projects</a>
      <header className="site-header">
        <a className="wordmark" href="#intro-heading" aria-label="Matheus Demeis introduction">Matheus Demeis<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href={socialLinks[2].href} target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight size={13} aria-hidden="true" /></a>
        </nav>
      </header>
      <Hero />
      <Section id="projects" title="Selected work"><ProjectsCompact projects={projects} /></Section>
      <About />
    </div>
  );
}
