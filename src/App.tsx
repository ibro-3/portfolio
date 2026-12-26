import { Approach } from "./components/Approach";
import { ContactForm } from "./components/ContactForm";
import { FeaturedWork } from "./components/FeaturedWork";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectGrid } from "./components/ProjectGrid";
import { PROJECTS } from "./data/projects";

export default function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Approach />
        <FeaturedWork projects={PROJECTS} />
        <ProjectGrid projects={PROJECTS} />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
