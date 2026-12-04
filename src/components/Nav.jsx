import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-page/90 backdrop-blur-md transition-[border-color] ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="font-display text-[1.1rem] font-bold tracking-[-0.01em]">
          {profile.displayName}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6">
          <ul className="hidden items-center gap-7 text-[0.95rem] text-slate md:flex">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-primary h-10 px-4 text-[0.9rem]">
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
