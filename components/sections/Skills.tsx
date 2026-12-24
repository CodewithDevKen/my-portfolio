import { skills } from '@/lib/data';

export function Skills() {
  return (
    <section id="skills" className="pt-32 pb-28">
      <h2 className="mb-5 text-xl font-medium">Skills and education</h2>
      <dl className="border-b border-line text-xl leading-normal">
        {skills.map((skill) => (
          <div
            key={skill.label}
            className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[200px_1fr]"
          >
            <dt className="text-muted">{skill.label}</dt>
            <dd>{skill.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
