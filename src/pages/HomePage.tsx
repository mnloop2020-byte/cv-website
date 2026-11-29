import Hero from "../components/sections/Hero.tsx";
import Projects from "../components/sections/Projects.tsx";
import Skills from "../components/sections/Skills.tsx";
import Education from "../components/sections/Education.tsx";
import Languages from "../components/sections/Languages.tsx";
import Content from "../components/sections/Content.tsx";
import Contact from "../components/sections/Contact.tsx";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Education />
      <Languages />
      <Content />
      <Contact />
    </main>
  );
}
