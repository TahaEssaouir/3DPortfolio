import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaLinkedinIn, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import DecryptedText from "./DecryptedText";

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
    tw: {
      ring: "focus-visible:ring-[#0A66C2]/40",
      pill: "group-hover:bg-[#0A66C2]/10 group-hover:border-[#0A66C2]/50",
      icon: "group-hover:text-[#0A66C2]",
      text: "group-hover:text-[#0A66C2]",
      textMuted: "group-hover:text-[#0A66C2]/70",
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/TahaEssaouir",
    external: true,
    Icon: FaGithub,
    tw: {
      ring: "focus-visible:ring-[#181717]/35",
      pill: "group-hover:bg-[#181717]/10 group-hover:border-[#181717]/40",
      icon: "group-hover:text-[#181717]",
      text: "group-hover:text-[#181717]",
      textMuted: "group-hover:text-[#181717]/70",
    },
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2126XXXXXXXX",
    external: true,
    Icon: FaWhatsapp,
    tw: {
      ring: "focus-visible:ring-[#25D366]/40",
      pill: "group-hover:bg-[#25D366]/10 group-hover:border-[#25D366]/55",
      icon: "group-hover:text-[#25D366]",
      text: "group-hover:text-[#25D366]",
      textMuted: "group-hover:text-[#25D366]/70",
    },
  },
  {
    label: "Email",
    href: "mailto:tessaouir@gmail.com",
    external: false,
    Icon: FaEnvelope,
    tw: {
      ring: "focus-visible:ring-[#EA4335]/35",
      pill: "group-hover:bg-[#EA4335]/10 group-hover:border-[#EA4335]/50",
      icon: "group-hover:text-[#EA4335]",
      text: "group-hover:text-[#EA4335]",
      textMuted: "group-hover:text-[#EA4335]/70",
    },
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

  {/*Contact*/}
 // const [activeContact, setActiveContact] = useState(null);
  const [activeSection, setActiveSection] = useState("#home");

  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  // sync ref
  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  // lock scroll when menu is open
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

  // close on ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpenRef.current) closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // active section observer
  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { root: null, rootMargin: "-40% 0px -55% 0px", threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // button hover (menu + close)
  useEffect(() => {
    const setupHover = (btn, mode) => {
      if (!btn) return null;

      const spans = btn.querySelectorAll("span");
      const top = spans[0];
      const bottom = spans[1];

      gsap.set(btn, { transformOrigin: "50% 50%" });

      const hoverTl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out", duration: 0.22 },
      });

      if (mode === "menu") {
        hoverTl
          .to(btn, { rotation: -6, scale: 1.05 }, 0)
          .to(top, { y: -2 }, 0)
          .to(bottom, { y: 2 }, 0);
      } else {
        hoverTl
          .to(btn, { rotation: 90, scale: 1.06 }, 0)
          .to(top, { scaleX: 1.08 }, 0)
          .to(bottom, { scaleX: 1.08 }, 0);
      }

      const onEnter = () => hoverTl.play();
      const onLeave = () => hoverTl.reverse();

      btn.addEventListener("mouseenter", onEnter);
      btn.addEventListener("mouseleave", onLeave);
      btn.addEventListener("focus", onEnter);
      btn.addEventListener("blur", onLeave);

      return () => {
        btn.removeEventListener("mouseenter", onEnter);
        btn.removeEventListener("mouseleave", onLeave);
        btn.removeEventListener("focus", onEnter);
        btn.removeEventListener("blur", onLeave);
        hoverTl.kill();
      };
    };

    const cleanupMenu = setupHover(menuBtnRef.current, "menu");
    const cleanupClose = setupHover(closeBtnRef.current, "close");

    return () => {
      cleanupMenu?.();
      cleanupClose?.();
    };
  }, []);

  useGSAP(
    () => {
      const nav = navRef.current;
      const overlay = overlayRef.current;
      const panel = panelRef.current;

      if (!nav || !overlay || !panel) return;

      // initial nav entrance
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

      // menu initial state
      gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(panel, { y: 18, autoAlpha: 0 });
      gsap.set(panel, { perspective: 900 });

      const q = gsap.utils.selector(panel);

      // menu button bars -> X on open
      const btn = menuBtnRef.current;
      const btnSpans = btn ? btn.querySelectorAll("span") : [];
      if (btnSpans.length) gsap.set(btnSpans, { transformOrigin: "50% 50%" });

      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .set(overlay, { pointerEvents: "auto" })
        .to(
          btnSpans,
          {
            y: 0,
            rotation: (i) => (i === 0 ? 45 : -45),
            duration: 0.28,
            ease: "power2.out",
          },
          0
        )
        .to(overlay, { autoAlpha: 1, duration: 0.18 }, 0)
        .to(panel, { y: 0, autoAlpha: 1, duration: 0.35 }, "<")
        .from(
          q(".menu-link"),
          {
            rotationX: 80,
            transformOrigin: "top center",
            autoAlpha: 0,
            y: 6,
            stagger: 0.08,
            duration: 0.45,
            immediateRender: false,
            ease: "power4.out",
          },
          "-=0.12"
        )
        .from(
          q(".menu-meta"),
          {
            y: 8,
            autoAlpha: 0,
            stagger: 0.05,
            duration: 0.28,
            immediateRender: false,
          },
          "-=0.28"
        );

      // reverse complete cleanup + restore button bars
      tl.eventCallback("onReverseComplete", () => {
        gsap.set(overlay, { pointerEvents: "none" });
        if (btnSpans.length) {
          gsap.set(btnSpans, {
            rotation: 0,
            y: (i) => (i === 0 ? "-0.375rem" : "0.375rem"),
          });
        }
      });

      tlRef.current = tl;

      // scroll show/hide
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
      // ✅ HOVER ANIMATION LINKS (front/back slide)
      // =========================
      const linkEls = gsap.utils.toArray(q(".menu-link"));
      const hoverCleanups = [];

      linkEls.forEach((a) => {
        const front = a.querySelector(".menu-link-front");
        const back = a.querySelector(".menu-link-back");
        const line = a.querySelector(".menu-underline"); // optional

        if (!front || !back) return;

        gsap.set(a, { transformOrigin: "0% 50%" });
        gsap.set(front, { yPercent: 0 });
        gsap.set(back, { yPercent: 115 });

        if (line) {
          gsap.set(line, {
            scaleX: a.dataset.active === "true" ? 1 : 0,
            transformOrigin: "0% 50%",
          });
        }

        const hoverTl = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out", duration: 0.28 },
        });

        hoverTl
          .to(front, { yPercent: -115 }, 0)
          .to(back, { yPercent: 0 }, 0);

        if (line) hoverTl.to(line, { scaleX: 1, duration: 0.22, ease: "power2.out" }, 0);

        const onEnter = () => hoverTl.play();
        const onLeave = () => hoverTl.reverse();

        a.addEventListener("mouseenter", onEnter);
        a.addEventListener("mouseleave", onLeave);
        a.addEventListener("focus", onEnter);
        a.addEventListener("blur", onLeave);

        hoverCleanups.push(() => {
          a.removeEventListener("mouseenter", onEnter);
          a.removeEventListener("mouseleave", onLeave);
          a.removeEventListener("focus", onEnter);
          a.removeEventListener("blur", onLeave);
          hoverTl.kill();
        });
      });

      return () => {
        st.kill();
        tl.kill();
        hoverCleanups.forEach((fn) => fn());
      };
    },
    { scope: rootRef }
  );

  // keep underline / active effect synced if you enable underline later
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const links = panel.querySelectorAll(".menu-link");
    links.forEach((link) => {
      const line = link.querySelector(".menu-underline");
      if (!line) return;
      const isActive = link.dataset.active === "true";
      gsap.set(line, { scaleX: isActive ? 1 : 0, transformOrigin: "0% 50%" });
    });
  }, [activeSection]);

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
          ref={menuBtnRef}
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={[
            "relative h-12 w-12 rounded-xl",
            "backdrop-blur-md",
            "flex items-center justify-center",
            "transition cursor-pointer",
            navLight
              ? "border border-black/15 bg-black/5 hover:bg-black/10"
              : "border border-black/20 bg-white/10 hover:bg-black/15",
          ].join(" ")}
        >
          <span className="absolute h-px w-5 -translate-y-1.5 bg-black/90" />
          <span className="absolute h-px w-5 translate-y-1.5 bg-black/90" />
        </button>
      </nav>

      {/* OVERLAY MENU (hidden by default to avoid flash) */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] bg-[rgb(246,238,225)] backdrop-blur-sm opacity-0 pointer-events-none"
        onClick={closeMenu}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-10 py-6">
          <a
            href="#home"
            className="text-2xl font-bold tracking-tighter text-black cursor-pointer"
            onClick={closeMenu}
          >
            TE.
          </a>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeMenu();
            }}
            aria-label="Close menu"
            className="h-12 w-12 rounded-xl border border-black/10 bg-black/5 hover:bg-black/10 transition cursor-pointer"
          >
            <span className="block mx-auto h-px w-5 bg-black rotate-45 translate-y-[0.5px]" />
            <span className="block mx-auto h-px w-5 bg-black -rotate-45 -translate-y-[0.5px]" />
          </button>
        </div>

        <div
          ref={panelRef}
          className="mx-auto max-w-6xl px-10 pt-1"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col items-center text-center">
            {/* LINKS */}
            <div className="flex flex-col items-start gap-5 text-left self-center">
              {LINKS.map((l) => {
                const isActive = activeSection === l.href;

                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={closeMenu}
                    data-active={isActive}
                    className={[
                      "menu-link cursor-pointer font-heading relative w-fit",
                      "text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.9] outline-none",
                      "text-black",
                    ].join(" ")}
                  >
                    {/* text slide */}
                    <span className="relative block overflow-hidden">
                      <span
                        className={[
                          "menu-link-front pointer-events-none block will-change-transform",
                          isActive ? "text-black/60" : "text-black",
                        ].join(" ")}
                      >
                        {l.label}
                      </span>

                      <span
                        className={[
                          "menu-link-back pointer-events-none absolute left-0 top-0 block will-change-transform",
                          isActive ? "text-black/60" : "text-black/60",
                        ].join(" ")}
                      >
                        {l.label}
                      </span>
                    </span>

                    {/* underline (optional) */}
                    {/*
                    <span
                      className={[
                        "menu-underline absolute left-0 -bottom-2 h-[3px] w-full will-change-transform",
                        isActive ? "bg-emerald-500" : "bg-black",
                      ].join(" ")}
                    />
                    */}
                  </a>
                );
              })}
            </div>

           {/* <div className="w-2/3 lg:w-1/2 h-px bg-black/10 my-6" aria-hidden="true" /> */}

{/* CONTACTS */}
{/*
<div className="mt-1 flex flex-col items-center">
  <div className="menu-meta font-heading text-black/50 text-sm uppercase tracking-widest mb-3">
    Social Network
  </div>

  <div className="flex flex-wrap items-center justify-center gap-5">
    {CONTACTS.map((c) => {
      const isActive = activeContact === c.label;

      return (
        <a
          key={c.label}
          href={c.href}
          target={c.external ? "_blank" : undefined}
          rel={c.external ? "noreferrer" : undefined}
          onClick={closeMenu}
          onMouseEnter={() => setActiveContact(c.label)}
          onMouseLeave={() => setActiveContact(null)}
          aria-label={c.label}
          className={[
            "menu-meta group inline-flex items-center gap-3 cursor-pointer outline-none",
            "text-black/80 transition-colors",
            "rounded-full",
            "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
            c.tw.ring,
          ].join(" ")}
        >
          <span
            className={[
              "inline-flex h-10 w-10 items-center justify-center rounded-full",
              "border border-black/15 bg-black/5",
              "transition-colors duration-200",
              c.tw.pill,
            ].join(" ")}
          >
            <c.Icon
              className={[
                "h-5 w-5 text-black/80 transition-colors duration-200",
                c.tw.icon,
              ].join(" ")}
              aria-hidden="true"
            />
          </span>

          <DecryptedText
            text={c.label}
            active={isActive}
            durationMs={1000}
            parentClassName={[
              "font-heading text-lg transition duration-200",
              isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1",
              c.tw.text,
            ].join(" ")}
            className={["transition-colors", c.tw.text].join(" ")}
            encryptedClassName={["transition-colors text-black/50", c.tw.textMuted].join(" ")}
          />
        </a>
      );
    })}
  </div>
</div>
*/}



            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
