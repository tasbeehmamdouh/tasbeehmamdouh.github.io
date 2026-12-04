import { profile } from '../data/profile';

export function Hero() {
  const { contact } = profile;

  return (
    <section id="top" className="wrap pb-20 pt-14 md:pb-28 md:pt-24">
      <p className="font-medium text-cobalt">
        {profile.title} at {profile.employer}
      </p>
      <h1 className="name-latin mt-4 font-display text-[clamp(3rem,8vw,6.75rem)] font-bold leading-[0.98] tracking-[-0.035em]">
        {profile.displayName}
      </h1>
      <p className="mt-7 max-w-[58ch] text-[1.15rem] leading-relaxed text-slate md:text-[1.3rem]">{profile.intro}</p>

      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href="#work" className="btn btn-primary">
          See my work
        </a>
        <a href="#contact" className="btn btn-outline">
          Contact me
        </a>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem]">
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="link">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
