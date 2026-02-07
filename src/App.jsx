import Header from "./components/Header";
import Hero from "./sections/Hero/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";

function App() {
  return (
    <main style={{ "--header-h": "88px" }} className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <Hero />

      <section id="about" className="scroll-mt-[var(--header-h)]">
        <About />
      </section>

      <section id="work" className="scroll-mt-[var(--header-h)]">
        <Projects />
      </section>

      <section id="contact" className="scroll-mt-[var(--header-h)]">{/* Contact */}</section>
    </main>
  );
}

export default App;



