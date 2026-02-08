


const About = () => {
  return (
    <section
      id="about"
      className="js-section relative isolate min-h-screen overflow-hidden bg-[rgb(35,44,91)] py-20 sm:py-28 scroll-mt-[var(--header-h)]"
    >
      <div className="pointer-events-none absolute inset-0">
      
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/70">
          About
        </div>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          About Section
        </h2>
        <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
          A cinematic, layered backdrop with soft glows and a subtle sweep, built
          entirely with Tailwind utilities.
        </p>
      </div>
    </section>
  );
};

export default About;