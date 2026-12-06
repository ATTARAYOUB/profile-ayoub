import { Nav } from "./components/layout/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { Missions } from "./sections/Missions";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";
import { Footer } from "./components/layout/Footer";
import { ChatWidget } from "./components/chatbot/ChatWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-base text-ink font-sans">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Missions />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
