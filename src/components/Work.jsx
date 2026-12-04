import { Link } from 'react-router-dom';
import { projects, projectPath } from '../data/projects';
import { ProjectImage } from './ProjectImage';

function ProjectEntry({ project, first }) {
  const href = projectPath(project.id);

  return (
    <article className="group">
      <Link to={href} className="block rounded-[22px] bg-mist p-3 transition-colors hover:bg-[#e9edf4] md:p-5" aria-label={`${project.title} case study`}>
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          priority={first}
          sizes="(max-width: 767px) 100vw, 1120px"
          className="aspect-[16/9] w-full rounded-[14px] border border-line object-cover object-top shadow-[0_20px_40px_-28px_rgb(15_26_46/0.5)]"
        />
      </Link>

      <div className="mt-7 grid gap-6 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            <Link to={href} className="transition-colors hover:text-cobalt">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-[0.98rem] text-slate">
            {project.kind}. {project.context}, {project.year}.
          </p>
        </div>
        <div className="md:col-span-7">
          <p className="max-w-[60ch] text-[1.08rem] leading-relaxed">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
            {project.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.98rem] font-medium">
            <li>
              <Link to={href} className="btn btn-outline h-11">
                Read the case study
              </Link>
            </li>
            {project.live ? (
              <li>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
                  {project.liveLabel || 'Visit the live site'}
                </a>
              </li>
            ) : null}
            {project.repo ? (
              <li>
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
                  Code on GitHub
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-4 md:grid-cols-12 md:gap-10">
          <h2 className="section-title md:col-span-5">Selected work</h2>
          <p className="max-w-[56ch] text-[1.08rem] leading-relaxed text-slate md:col-span-7">
            Two client websites and the agency’s own site from my current job, and an e-commerce platform I am building
            on my own. Each case study explains what I built and why I built it that way.
          </p>
        </div>
        <div className="mt-14 grid gap-20 md:gap-28">
          {projects.map((project, i) => (
            <ProjectEntry key={project.id} project={project} first={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
