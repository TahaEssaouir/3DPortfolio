import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Header = () => {
  const navRef = useRef();

  useGSAP(() => {
    // Animation mn l-fouq l-teht mnin kiy-thl l-site
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
    });
  }, { scope: navRef });

  return (
    <nav ref={navRef} className="fixed top-0 w-full flex justify-between items-center px-10 py-6 z-50 bg-transparent text-white">
      <div className="text-2xl font-bold tracking-tighter">TE.</div>
      <div className="flex gap-8 text-sm uppercase tracking-widest font-medium">
        <a href="#work" className="hover:text-blue-500 transition-colors">Work</a>
        <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
        <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
      </div>
    </nav>
  );
};

export default Header;