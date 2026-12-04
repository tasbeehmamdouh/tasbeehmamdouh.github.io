import { Link, Navigate, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Nav } from '../components/Nav';
import { ProjectImage } from '../components/ProjectImage';
import { getProject, projectPath, projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

function Block({ title, children }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.015em]">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);
  usePageMeta(project?.title, project?.summary);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: 'My part', value: project.role },
    { label: 'Context', value: project.context },
    { label: 'Year', value: project.year },
    { label: 'Built with', value: project.stack.join(', ') },
    project.status ? { label: 'Status', value: project.status } : null,
  ].filter(Boolean);

  return (
    <>
      <Nav />
      <main>
        <article className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
          <Link to="/#work" className="link text-[0.95rem]">
            All work
          </Link>

          <header className="mt-8 max-w-[860px]">
            <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[1] tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="mt-3 text-[1.05rem] text-slate">
              {project.kind}. {project.context}, {project.year}.
            </p>
            <p className="mt-6 max-w-[58ch] text-[1.2rem] leading-relaxed">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
              {project.stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
            <ul className="mt-7 flex flex-wrap items-center gap-3 font-medium">
              {project.live ? (
                <li>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    {project.liveLabel || 'Visit the live site'}
                  </a>
                </li>
              ) : null}
              {project.repo ? (
                <li>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    Code on GitHub
                  </a>
                </li>
              ) : null}
            </ul>
          </header>

          <figure className="mt-12 rounded-[22px] bg-mist p-3 md:p-5">
            <ProjectImage
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              priority
              sizes="(max-width: 1179px) 100vw, 1100px"
              className="w-full rounded-[14px] border border-line shadow-[0_20px_40px_-28px_rgb(15_26_46/0.5)]"
            />
          </figure>

          <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="grid gap-10 md:col-span-8">
              <Block title="The brief">
                <p className="max-w-[64ch] leading-relaxed">{project.problem}</p>
              </Block>
              <Block title="What I built">
                <ul className="list max-w-[64ch] leading-relaxed">
                  {project.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Block>
              <Block title="Technical decisions">
                <ul className="list max-w-[64ch] leading-relaxed">
                  {project.decisions.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Block>
            </div>

            <aside className="md:col-span-4">
              <dl className="grid gap-5 rounded-[18px] bg-mist p-6 text-[0.98rem]">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[0.9rem] font-medium text-cobalt">{f.label}</dt>
                    <dd className="mt-0.5">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {next && next.id !== project.id ? (
            <p className="mt-20 border-t border-line pt-8 text-[1.05rem]">
              <span className="text-slate">Next project: </span>
              <Link to={projectPath(next.id)} className="link font-display text-[1.6rem] font-bold tracking-[-0.015em]">
                {next.title}
              </Link>
            </p>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
