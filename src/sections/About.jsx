


const About = () => {
  return (
    <section
      id="about"
      className="relative  isolate overflow-hidden  bg-[#0e0f12] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,214,102,0.28),rgba(255,214,102,0)_60%)]" />
        <div className="absolute -right-24 top-12 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),rgba(56,189,248,0)_60%)]" />
        <div className="absolute -left-28 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.22),rgba(244,63,94,0)_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.02),rgba(255,255,255,0)_45%,rgba(255,255,255,0.03))]" />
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