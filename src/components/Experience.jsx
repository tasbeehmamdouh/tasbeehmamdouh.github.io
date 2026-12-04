import { experience } from '../data/experience';
import { skills } from '../data/skills';

export function Experience() {
  return (
    <section id="experience" className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <h2 className="section-title">Experience</h2>

        <ol className="mt-12 grid gap-5">
          {experience.map((item) => (
            <li
              key={item.id}
              className={`grid gap-4 rounded-[18px] border bg-page p-6 md:grid-cols-12 md:gap-10 md:p-9 ${
                item.current ? 'border-cobalt/40' : 'border-line'
              }`}
            >
              <div className="md:col-span-4">
                <p className={`text-[0.95rem] tabular-nums ${item.current ? 'font-medium text-cobalt' : 'text-slate'}`}>
                  {item.dates}
                </p>
                <h3 className="mt-1 font-display text-[1.45rem] font-bold leading-tight tracking-[-0.015em]">{item.role}</h3>
                <p className="mt-0.5 text-slate">{item.org}</p>
              </div>
              <div className="md:col-span-8">
                {item.summary ? <p className="mb-4 max-w-[64ch] text-slate">{item.summary}</p> : null}
                <ul className="list max-w-[68ch] leading-relaxed">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div id="skills" className="mt-20">
          <h2 className="section-title">Technical skills</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-display text-[1.1rem] font-bold">{s.group}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item} className="chip bg-page">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
