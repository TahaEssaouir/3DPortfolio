import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    // 1. Reveal dyal l-grid lines
    tl.from(".grid-line", {
      scaleY: 0,
      transformOrigin: "top",
      duration: 1.5,
      stagger: 0.2,
      ease: "power4.inOut"
    })
    // 2. Reveal dyal l-text (Software Engineer)
    .from(".hero-title", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    }, "-=0.5")
    // 3. Reveal dyal ESSAOUIR TAHA (Zedna l-opacity f l-animation)
    .from(".big-text", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out"
    }, "-=0.8");

  }, { scope: container });

  return (
    <section ref={container} className="relative h-screen w-full bg-[rgb(13,19,35)] overflow-hidden flex flex-col justify-between">
      
      {/* Background Grid Lines */}
      <div className="absolute inset-0 flex justify-between px-[10%] pointer-events-none">
        {[1, 2, 3, 4].map((line) => (
          <div key={line} className="grid-line w-[1px] h-full bg-white/5"></div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 grid grid-cols-4 gap-0 h-full px-[10%] pt-40">
        <div className="col-span-2 relative">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-blue-400/20 to-transparent blur-[120px] rounded-full"></div>
        </div>

        <div className="col-span-2 flex flex-col justify-start pt-10">
          <h2 className="hero-title text-5xl md:text-7xl font-medium text-white leading-tight">
            Software <br /> Engineer<span className="text-blue-400 font-light">|</span>
          </h2>
          
          <div className="hero-title mt-12 flex items-center gap-4 group cursor-pointer w-fit">
            <span className="text-white font-bold tracking-widest text-sm border-b border-blue-400 pb-1 uppercase">Discover</span>
            <span className="text-white text-xl group-hover:translate-x-2 transition-transform text-blue-400">→</span>
          </div>
        </div>
      </div>

      {/* ESSAOUIR TAHA - Zedna f l-opacity l-20% bach t-ban mzyan */}
      <div className="relative z-10 w-full overflow-hidden pb-4">
        <h1 className="big-text text-[15vw] font-black text-white/20 leading-none tracking-tighter uppercase whitespace-nowrap pointer-events-none">
          ESSAOUIR TAHA
        </h1>
      </div>

    </section>
  );
};

export default Hero;