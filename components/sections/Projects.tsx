import { AquariumDemo } from '@/components/demos/AquariumDemo';
import { ParkingDemo } from '@/components/demos/ParkingDemo';

const projects = [
  {
    name: 'iAqua Monitoring App',
    text: 'Mobile app that shows live aquarium sensor data, schedules feeding and keeps a history log, with a built-in chatbot.',
    stack: 'React Native, Firebase, Arduino',
    demo: <AquariumDemo />,
  },
  {
    name: 'Smart Parking App',
    text: 'Mobile app that shows which parking spaces are free, using live readings from physical sensors.',
    stack: 'React Native, Firebase, Arduino',
    demo: <ParkingDemo />,
  },
];

export function Projects() {
  return (
    <section id="projects" className="pt-32">
      <h2 className="mb-5 text-xl font-medium">Projects</h2>
      <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className="min-w-0">
            {project.demo}
            <h3 className="mt-6 mb-1.5 text-2xl font-medium tracking-[-0.015em]">{project.name}</h3>
            <p className="mb-2.5 text-muted">{project.text}</p>
            <p className="text-[15px]">{project.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
