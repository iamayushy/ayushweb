import ModernHero from "@/components/ModernHero";
import FloatingNav from "@/components/FloatingNav";
import StorySection from "@/components/StorySection";
import ExperienceSection from "@/components/ExperienceSection";
// import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <section id="home">
        <ModernHero />
      </section>

      {/* <section id="projects">
        <ProjectsSection />
      </section> */}

      <section id="work">
        <ExperienceSection />
      </section>

      <section id="about">
        <StorySection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>

      <FloatingNav />
    </div>
  )
}

export default App

