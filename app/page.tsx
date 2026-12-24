import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Header } from '@/components/sections/Header';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';

export default function Home() {
  return (
    <>
      <Header />
      <main className="shell">
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
    </>
  );
}
