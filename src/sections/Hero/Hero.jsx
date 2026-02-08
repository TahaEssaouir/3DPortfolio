import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
  const container = useRef(null);

  const wash = useRef(null);
  const tintA = useRef(null);
  const tintB = useRef(null);
  const tintC = useRef(null);

  useGSAP(() => {
    // init vars
    gsap.set(wash.current, {
      "--top": "#E8F6FF",
      "--mid": "#F8F3E8",
      "--bot": "#F6F6F2",
    });

    gsap.set(tintA.current, { "--x": "18%", "--y": "10%", "--c": "rgba(188,232,255,0.85)" });
    gsap.set(tintB.current, { "--x": "86%", "--y": "12%", "--c": "rgba(255,223,190,0.85)" });
    gsap.set(tintC.current, { "--x": "55%", "--y": "95%", "--c": "rgba(232,224,255,0.70)" });

    // animate wash
    gsap.to(wash.current, {
      keyframes: [
        { "--top": "#E8F6FF", "--mid": "#F8F3E8", "--bot": "#F6F6F2", duration: 0 },
        { "--top": "#FFF1D8", "--mid": "#EEF7FF", "--bot": "#F7F7F3", duration: 10 },
        { "--top": "#EAF4FF", "--mid": "#F9F0E3", "--bot": "#F6F6F2", duration: 10 },
        { "--top": "#E8F6FF", "--mid": "#F8F3E8", "--bot": "#F6F6F2", duration: 10 },
      ],
      repeat: -1,
      ease: "sine.inOut",
    });

    // animate radial positions + colors
    gsap.to(tintA.current, {
      keyframes: [
        { "--x": "18%", "--y": "10%", "--c": "rgba(188,232,255,0.85)", duration: 0 },
        { "--x": "26%", "--y": "16%", "--c": "rgba(170,220,255,0.90)", duration: 12 },
        { "--x": "14%", "--y": "8%",  "--c": "rgba(205,245,255,0.80)", duration: 12 },
        { "--x": "18%", "--y": "10%", "--c": "rgba(188,232,255,0.85)", duration: 12 },
      ],
      repeat: -1,
      ease: "sine.inOut",
    });

    gsap.to(tintB.current, {
      keyframes: [
        { "--x": "86%", "--y": "12%", "--c": "rgba(255,223,190,0.85)", duration: 0 },
        { "--x": "78%", "--y": "20%", "--c": "rgba(255,210,165,0.88)", duration: 14 },
        { "--x": "90%", "--y": "10%", "--c": "rgba(255,235,210,0.80)", duration: 14 },
        { "--x": "86%", "--y": "12%", "--c": "rgba(255,223,190,0.85)", duration: 14 },
      ],
      repeat: -1,
      ease: "sine.inOut",
    });

    gsap.to(tintC.current, {
      keyframes: [
        { "--x": "55%", "--y": "95%", "--c": "rgba(232,224,255,0.70)", duration: 0 },
        { "--x": "48%", "--y": "88%", "--c": "rgba(226,208,255,0.78)", duration: 16 },
        { "--x": "60%", "--y": "98%", "--c": "rgba(210,236,255,0.68)", duration: 16 },
        { "--x": "55%", "--y": "95%", "--c": "rgba(232,224,255,0.70)", duration: 16 },
      ],
      repeat: -1,
      ease: "sine.inOut",
    });
  }, { scope: container });

  return (
    <section
      ref={container}
      id="home"
      className="js-section relative isolate min-h-screen overflow-hidden bg-[#F6F6F2]"
    >
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          ref={wash}
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--top) 0%, var(--mid) 55%, var(--bot) 100%)",
          }}
        />
        <div
          ref={tintA}
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at var(--x) var(--y), var(--c), transparent 55%)",
          }}
        />
        <div
          ref={tintB}
          className="absolute inset-0 opacity-65"
          style={{
            background:
              "radial-gradient(circle at var(--x) var(--y), var(--c), transparent 58%)",
          }}
        />
        <div
          ref={tintC}
          className="absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(circle at var(--x) var(--y), var(--c), transparent 60%)",
          }}
        />
      </div>

      {/* content (اختياري) */}
      <div className="js-section-inner relative z-10 pt-28 px-[10%]">
        {/* ... */}
      </div>
    </section>
  );
};

export default Hero;
