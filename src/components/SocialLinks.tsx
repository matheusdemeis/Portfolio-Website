import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';

export default function SocialLinks({ label }: { label: string }) {
  return (
    <nav className="social-links" aria-label={label}>
      {socialLinks.map(link => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-action">
          {link.label === 'View Resume' ? 'Resume' : link.label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
