import { profile } from '../data/profile';

export function About() {
  const { education } = profile;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <h2 className="section-title md:col-span-4">About</h2>
        <div className="md:col-span-8">
          <div className="max-w-[62ch] space-y-4 text-[1.1rem] leading-relaxed">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2">
            <div className="bg-page p-6">
              <dt className="text-[0.9rem] font-medium text-cobalt">Education</dt>
              <dd className="mt-2">
                {education.degree}
                <span className="mt-1 block text-[0.95rem] text-slate">
                  {education.school}, {education.years}
                </span>
              </dd>
            </div>
            <div className="bg-page p-6">
              <dt className="text-[0.9rem] font-medium text-cobalt">Graduation project</dt>
              <dd className="mt-2 text-[0.98rem]">{education.project.replace('Graduation project: ', '')}</dd>
            </div>
            <div className="bg-page p-6">
              <dt className="text-[0.9rem] font-medium text-cobalt">Languages</dt>
              <dd className="mt-2">{profile.languages}</dd>
            </div>
            <div className="bg-page p-6">
              <dt className="text-[0.9rem] font-medium text-cobalt">Based in</dt>
              <dd className="mt-2">{profile.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
