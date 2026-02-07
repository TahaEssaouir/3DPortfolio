import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaLinkedinIn, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";


gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const CONTACTS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/taha-essaouir-26228a168/",
    external: true,
    Icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/TahaEssaouir",
    external: true,
    Icon: FaGithub,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2126XXXXXXXX", // ⚠️ remplace par ton numéro
    external: true,
    Icon: FaWhatsapp,
  },
  {
    label: "Email",
    href: "mailto:tessaouir@gmail.com",
    external: false,
    Icon: FaEnvelope,
  },
];



const Header = () => {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);

  const tlRef = useRef(null);
  const hiddenRef = useRef(false);
  const menuOpenRef = useRef(false);

  const [isBlur, setIsBlur] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (menuOpen) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const openMenu = () => {
    if (!tlRef.current || tlRef.current.isActive()) return;
    setMenuOpen(true);
    tlRef.current.play(0);
  };

  const closeMenu = () => {
    if (!tlRef.current || tlRef.current.isActive()) return;
    setMenuOpen(false);
    tlRef.current.reverse();
  };

  const toggleMenu = () => {
    if (menuOpenRef.current) closeMenu();
    else openMenu();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpenRef.current) closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useGSAP(
    () => {
      const nav = navRef.current;
      const overlay = overlayRef.current;
      const panel = panelRef.current;
      if (!nav || !overlay || !panel) return;

      gsap.fromTo(
        nav,
        { y: -90, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: "power4.out" }
      );

      const show = () => {
        if (!hiddenRef.current) return;
        hiddenRef.current = false;

        gsap.to(nav, {
          y: 0,
          autoAlpha: 1,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
          onStart: () => (nav.style.pointerEvents = "auto"),
        });
      };

      const hide = () => {
        if (hiddenRef.current) return;
        hiddenRef.current = true;

        gsap.to(nav, {
          y: -110,
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
          onStart: () => (nav.style.pointerEvents = "none"),
        });
      };

      gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(panel, { y: 18, autoAlpha: 0 });

      const q = gsap.utils.selector(panel);

      // ✅ Menu timeline
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .set(overlay, { pointerEvents: "auto" })
        .to(overlay, { autoAlpha: 1, duration: 0.18 })
        .to(panel, { y: 0, autoAlpha: 1, duration: 0.35 }, "<")
        .from(
          q(".menu-link"),
          {
            y: 14,
            autoAlpha: 0,
            stagger: 0.07,
            duration: 0.32,
            immediateRender: false,
          },
          "-=0.18"
        )
        .from(
          q(".menu-meta"),
          {
            y: 10,
            autoAlpha: 0,
            stagger: 0.05,
            duration: 0.25,
            immediateRender: false,
          },
          "-=0.22"
        );

      tl.eventCallback("onReverseComplete", () => {
        gsap.set(overlay, { pointerEvents: "none" });
      });

      tlRef.current = tl;

      // ✅ Scroll trigger show/hide
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setIsBlur(y > 100);

          if (menuOpenRef.current) {
            show();
            return;
          }

          if (y <= 100) {
            show();
            return;
          }

          if (self.direction === 1) hide();
          else show();
        },
      });

      // =========================
      // ✅ HOVER GSAP SUR LES LIENS
      // =========================
      const links = gsap.utils.toArray(q(".menu-link"));

      // init state (front/back + underline)
      links.forEach((a) => {
        const front = a.querySelector(".menu-link-front");
        const back = a.querySelector(".menu-link-back");
        const line = a.querySelector(".menu-underline");

        if (!front || !back || !line) return;

        gsap.set(front, { yPercent: 0 });
        gsap.set(back, { yPercent: 115 });
        gsap.set(line, { scaleX: 0, transformOrigin: "0% 50%" });
      });

      const cleanups = [];
      links.forEach((a) => {
        const front = a.querySelector(".menu-link-front");
        const back = a.querySelector(".menu-link-back");
        const line = a.querySelector(".menu-underline");
        if (!front || !back || !line) return;

        const hoverTl = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .to(front, { yPercent: -115, duration: 0.35 }, 0)
          .to(back, { yPercent: 0, duration: 0.35 }, 0)
          .to(line, { scaleX: 1, duration: 0.28 }, 0.06);

        const onEnter = () => hoverTl.play();
        const onLeave = () => hoverTl.reverse();

        a.addEventListener("mouseenter", onEnter);
        a.addEventListener("mouseleave", onLeave);

        // accessibilité clavier
        a.addEventListener("focus", onEnter);
        a.addEventListener("blur", onLeave);

        cleanups.push(() => {
          a.removeEventListener("mouseenter", onEnter);
          a.removeEventListener("mouseleave", onLeave);
          a.removeEventListener("focus", onEnter);
          a.removeEventListener("blur", onLeave);
          hoverTl.kill();
        });
      });

      return () => {
        cleanups.forEach((fn) => fn());
        st.kill();
        tl.kill();
      };
    },
    { scope: rootRef }
  );

  const navLight = isBlur;

  return (
    <div ref={rootRef}>
      {/* TOP NAV */}
      <nav
        ref={navRef}
        className={[
          "fixed top-0 left-0 right-0 z-50",
          "flex items-center justify-between",
          "px-10 py-6",
          "transition-all duration-300 will-change-transform",
          isBlur
            ? "bg-white/35 backdrop-blur-md text-white"
            : "bg-transparent text-white",
        ].join(" ")}
      >
        <a
          href="#home"
          className={[
            "text-2xl font-bold tracking-tighter",
            navLight ? "text-black" : "text-black/90",
          ].join(" ")}
        >
          TE.
        </a>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={[
            "relative h-12 w-12 rounded-xl",
            "backdrop-blur-md",
            "flex items-center justify-center",
            "transition",
            navLight
              ? "border border-black/15 bg-black/5 hover:bg-black/10"
              : "border border-black/20 bg-white/10 hover:bg-black/15",
          ].join(" ")}
        >
          <span
            className={[
              "absolute h-px w-5 -translate-y-1.5",
              navLight ? "bg-black/90" : "bg-black/90",
            ].join(" ")}
          />
          <span
            className={[
              "absolute h-px w-5 translate-y-1.5",
              navLight ? "bg-black/90" : "bg-black/90",
            ].join(" ")}
          />
        </button>
      </nav>

      {/* OVERLAY MENU */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-sm"
        onClick={closeMenu}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-10 py-6">
          <a
            href="#home"
            className="text-2xl font-bold tracking-tighter text-black"
            onClick={closeMenu}
          >
            TE.
          </a>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeMenu();
            }}
            aria-label="Close menu"
            className="h-12 w-12 rounded-xl border border-black/10 bg-black/5 hover:bg-black/10 transition"
          >
            <span className="block mx-auto h-px w-5 bg-black rotate-45 translate-y-[0.5px]" />
            <span className="block mx-auto h-px w-5 bg-black -rotate-45 -translate-y-[0.5px]" />
          </button>
        </div>

        <div
          ref={panelRef}
          className="mx-auto max-w-6xl px-10 pt-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-12 gap-10 items-start">
            <div className="col-span-12 lg:col-span-7">
              <div className="flex flex-col gap-4">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={closeMenu}
                    className="menu-link relative w-fit text-black text-5xl md:text-6xl font-black leading-[0.95] outline-none"
                  >
                    {/* text slide */}
                    <span className="relative block overflow-hidden">
                      <span className="menu-link-front block will-change-transform">
                        {l.label}
                      </span>
                      <span className="menu-link-back absolute left-0 top-0 block text-black/60 will-change-transform">
                        {l.label}
                      </span>
                    </span>

                    {/* underline */}
                    <span className="menu-underline absolute left-0 -bottom-2 h-[3px] w-full bg-black will-change-transform" />
                  </a>
                ))}
              </div>
            </div>

       <div className="col-span-12 lg:col-span-5">
            <div className="menu-meta text-black/70 text-sm uppercase tracking-widest mb-3">
              Contact
            </div>

            <div className="flex flex-col gap-3">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noreferrer" : undefined}
                  onClick={closeMenu}
                  className="menu-meta contact-link relative w-fit text-black/80 hover:text-black text-lg transition outline-none"
                >
                  <span className="contact-text inline-block will-change-transform">
                    {c.label}
                  </span>
                  <span className="contact-underline absolute left-0 -bottom-1 h-[2px] w-full bg-black/80 will-change-transform" />
                </a>
              ))}
            </div>

            <div className="menu-meta text-black/70 text-lg mt-6">
              Casablanca, Morocco
            </div>
          </div>


            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
