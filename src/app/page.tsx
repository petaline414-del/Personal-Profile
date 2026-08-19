import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Portfolio from "@/components/Portfolio";
import AISkills from "@/components/AISkills";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Portfolio />
      <AISkills />
    </main>
  );
}
