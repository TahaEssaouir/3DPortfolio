import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/Header";
import Hero from "./sections/Hero/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const sections = gsap.utils.toArray(".js-section");
    if (!sections.length) return undefined;

    const animations = sections
      .map((section) => {
        const inner = section.querySelector(".js-section-inner");
        if (!inner) return null;

        return gsap.fromTo(
          inner,
          { y: 60, autoAlpha: 0.65 },
          {
            y: -60,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );
      })
      .filter(Boolean);

    return () => {
      animations.forEach((anim) => {
        anim.scrollTrigger?.kill();
        anim.kill();
      });
    };
  }, []);

  return (
    <main style={{ "--header-h": "88px" }} className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <Hero />

      <section
        id="about"
        className="js-section about-section relative min-h-screen overflow-hidden scroll-mt-[var(--header-h)]"
      >
        <About />
      </section>

      <section
        id="work"
        className="js-section min-h-screen scroll-mt-[var(--header-h)]"
      >
        <Projects />
      </section>

      <section
        id="contact"
        className="js-section min-h-screen scroll-mt-[var(--header-h)]"
      >
        <div className="js-section-inner mx-auto max-w-6xl px-6 py-20 text-white">
          <h2 className="text-4xl font-bold mb-8">Contact Section</h2>
        </div>
      </section>
    </main>
  );
}

export default App;



