import Section from './Section';
import SocialLinks from './SocialLinks';
import Experience from './Experience';
import { experience } from '../data/experience';

export default function About() {
  return (
    <Section id="about" title="A little about me">
      <div className="about-layout">
        <div className="about-copy">
          <p>I studied Full-Stack Web Development at BCIT in Canada and worked on insurance software at Vero Ventures. I’m drawn to the space where technology meets business: understanding a problem, then building something useful.</p>
        </div>
        <Experience items={experience} />
      </div>
      <SocialLinks label="Contact and professional links" />
    </Section>
  );
}
