import { Approach } from "./components/Approach";
import { ContactForm } from "./components/ContactForm";
import { FeaturedWork } from "./components/FeaturedWork";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectGrid } from "./components/ProjectGrid";
import { FLAGSHIP_IDS, PROJECTS, type Project } from "./data/projects";

const flagships: Project[] = FLAGSHIP_IDS.flatMap((id) => {
  const found = PROJECTS.find((p) => p.id === id);
  return found ? [found] : [];
});

const gridProjects = PROJECTS.filter((p) => !FLAGSHIP_IDS.includes(p.id));

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero repoCount={PROJECTS.length} />
        <Approach />
        <FeaturedWork projects={flagships} />
        <ProjectGrid projects={gridProjects} />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
