import type { ExperienceItem } from '../types';

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <ul id="experience" className="experience-list" aria-label="Experience and education">
      {items.map(item => (
        <li key={item.id} className="experience-entry">
          <div>
            <h3>{item.title.includes('BCIT') ? 'BCIT' : item.title}</h3>
            <p>{item.role.replace(' Diploma', '')}</p>
          </div>
          <span>{item.year.replace('-', '–')}</span>
        </li>
      ))}
    </ul>
  );
}
