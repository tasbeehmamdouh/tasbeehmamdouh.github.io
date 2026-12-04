import { profile } from '../data/profile';

export function Contact() {
  const { contact } = profile;

  return (
    <section id="contact" className="bg-navy py-20 text-white md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <h2 className="section-title md:col-span-4">Contact</h2>
        <div className="md:col-span-8">
          <p className="max-w-[52ch] text-[1.1rem] leading-relaxed text-white/75">
            I am open to frontend, backend and full-stack web development roles. Email is the quickest way to reach me.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-6 inline-block font-display text-[clamp(1.4rem,3.6vw,2.6rem)] font-semibold tracking-[-0.02em] underline decoration-white/30 decoration-1 underline-offset-[0.2em] [overflow-wrap:anywhere] transition-colors hover:decoration-white"
          >
            {contact.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white hover:text-navy">
              LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white hover:text-navy">
              GitHub
            </a>
            <a href={contact.phoneHref} className="btn border border-white/30 text-white hover:bg-white hover:text-navy">
              {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
