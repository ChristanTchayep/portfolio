import { Hero } from "../components/hero";
import { About } from "../components/about";
import { Experience } from "../components/experience";
import { Skills } from "../components/skills";
import { Education } from "../components/education";
import { Achievements } from "../components/achievements";
import { ProjectsSection } from "../components/projects";
import { Contact } from "../components/contact";

// The page is pre-built as static HTML. Rebuilding it every hour keeps the age up to date
// without a new deployment.
export const revalidate = 3600;

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Achievements />
      <ProjectsSection />
      <Contact />
    </main>
  );
}
