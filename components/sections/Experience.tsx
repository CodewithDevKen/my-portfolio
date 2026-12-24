import { jobs } from '@/lib/data';

export function Experience() {
  return (
    <section id="experience" className="pt-32">
      <h2 className="mb-5 text-xl font-medium">Experience</h2>
      <div className="-mx-4 border-b border-line">
        {jobs.map((job) => (
          <article
            key={job.dates}
            className="row-fill grid gap-x-10 gap-y-2 border-t border-line px-4 py-7 lg:grid-cols-[200px_3fr_4fr]"
          >
            <p className="pt-1 opacity-[.72]">{job.dates}</p>
            <div>
              <h3 className="text-2xl leading-[1.3] font-medium tracking-[-0.015em]">{job.role}</h3>
              <p className="opacity-[.72]">{job.company}</p>
            </div>
            <div>
              <p className="mt-0.5 mb-2.5">{job.text}</p>
              <p className="text-[15px] opacity-[.72]">{job.tags.join(', ')}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
