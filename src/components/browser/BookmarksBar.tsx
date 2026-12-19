import { FileText } from 'lucide-react';
import { profile } from '../../data/content';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';

const bookmarks = [
  { label: 'GitHub', href: profile.github, icon: <GithubIcon size={13} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinIcon size={13} /> },
  { label: 'Résumé', href: profile.resume, icon: <FileText size={13} aria-hidden="true" /> },
];

export default function BookmarksBar() {
  return (
    <div className="bookmarks" aria-label="Bookmarks">
      {bookmarks.map((b) => (
        <a key={b.label} className="bookmark" href={b.href} target="_blank" rel="noopener noreferrer">
          {b.icon}
          <span>{b.label}</span>
        </a>
      ))}
    </div>
  );
}
