import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="bg-navy text-white/60">
      <div className="wrap flex flex-col gap-2 border-t border-white/10 py-8 text-[0.9rem] sm:flex-row sm:justify-between">
        <p>
          {profile.fullName}, {profile.location}
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
