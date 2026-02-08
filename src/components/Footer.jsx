import { useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import DecryptedText from "./DecryptedText";

	const SOCIALS = [
	{
		label: "GitHub",
		href: "https://github.com/TahaEssaouir",
		external: true,
		Icon: FaGithub,
		color: "#111827",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/taha-essaouir-26228a168/",
		external: true,
		Icon: FaLinkedinIn,
		color: "#0A66C2",
	},
	{
		label: "Email",
		href: "mailto:tessaouir@gmail.com",
		external: false,
		Icon: FaEnvelope,
		color: "#EA4335",
	},
	{
		label: "WhatsApp",
		href: "https://wa.me/212620071433",
		external: true,
		Icon: FaWhatsapp,
		color: "#25D366",
	},
	];


	gsap.registerPlugin(ScrollTrigger);

	const Footer = () => {
	const year = new Date().getFullYear();
	const rootRef = useRef(null);

	const [activeSocial, setActiveSocial] = useState(null);




	useGSAP(
		() => {
		const q = gsap.utils.selector(rootRef);

		// =========================
		// 1) Reveal on scroll (stagger)
		// =========================
		const links = gsap.utils.toArray(q(".footer-link"));

		gsap.set(links, { transformPerspective: 900 });
		gsap.fromTo(
			links,
			{ autoAlpha: 0, y: 10, rotationX: 70, transformOrigin: "top center" },
			{
			autoAlpha: 1,
			y: 0,
			rotationX: 0,
			duration: 0.7,
			ease: "power3.out",
			stagger: 0.08,
			scrollTrigger: {
				trigger: rootRef.current,
				start: "top 85%",
				toggleActions: "play none none reverse",
			},
			}
		);

		// =========================
		// 2) Hover effect (front/back slide + underline)
		// =========================
		const cleanups = [];

		links.forEach((a) => {
			const front = a.querySelector(".footer-link-front");
			const back = a.querySelector(".footer-link-back");
			const line = a.querySelector(".footer-underline");

			if (!front || !back) return;

			gsap.set(front, { yPercent: 0 });
			gsap.set(back, { yPercent: 115 });
			if (line) gsap.set(line, { scaleX: 0, transformOrigin: "0% 50%" });

			const hoverTl = gsap.timeline({
			paused: true,
			defaults: { ease: "power3.out", duration: 0.26 },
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
			ScrollTrigger.getAll().forEach((st) => {
			// évite de tuer tes autres triggers ailleurs si tu en as
			if (st?.vars?.trigger === rootRef.current) st.kill();
			});
		};
		},
		{ scope: rootRef }
	);

	return (
		<footer ref={rootRef} className="bg-[rgb(246,238,225)] text-[#3a3a3a]">
		<div className="mx-auto max-w-6xl px-6 py-10">
			<div className="flex flex-col items-center gap-6 border-b border-black/10 pb-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
			<div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
				<span className="font-heading text-lg tracking-[0.12em]">TE.</span>
				<span className="h-px w-10 bg-[#d4582e]" aria-hidden="true" />
				<span className="text-xs uppercase tracking-[0.28em] text-black/50">
				{year} All rights reserved
				</span>
			</div>

			<nav aria-label="Footer navigation" className="w-full lg:w-auto">
				{/* Links */}
				<div className="menu-meta mb-3 inline-flex items-center gap-2 border-b border-black/20 pb-1">
					<span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d4582e]" aria-hidden="true" />
					<span className="font-heading text-[0.7rem] uppercase tracking-[0.45em] text-black/80">
						Menu
					</span>
				</div>
				<ul className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.32em] text-black/60 lg:justify-start">
				{[
					{ label: "Home", href: "#home" },
					{ label: "Portfolio", href: "#work" },
					{ label: "Contact", href: "#contact" },
				].map((l) => (
					<li key={l.href}>
					<a
						href={l.href}
						className={[
						"footer-link relative inline-block outline-none cursor-pointer",
						"transition-colors hover:text-black focus:text-black",
						].join(" ")}
					>
						{/* text slide */}
						<span className="relative block overflow-hidden leading-none">
						<span className="footer-link-front block will-change-transform">
							{l.label}
						</span>
						<span className="footer-link-back absolute left-0 top-0 block text-black/70 will-change-transform">
							{l.label}	
						</span>
						</span>

						{/* underline 
						<span
						className="footer-underline absolute left-0 -bottom-2 h-[2px] w-full bg-red-400"
						aria-hidden="true"
						/>*/}                  </a>
					</li>
				))}
				</ul>
			</nav>

	
	<div className="flex flex-col items-center justify-center gap-3 lg:items-start lg:justify-start">
	{/* Social Network */}
	 <div className="menu-meta inline-flex items-center gap-2 border-b border-black/20 pb-1">
			<span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d4582e]" aria-hidden="true" />
			<span className="font-heading text-[0.7rem] uppercase tracking-[0.45em] text-black/80">
    Social Network
			</span>
  </div>
	<div className="flex items-center gap-3">
	{SOCIALS.map((s) => (
		<a
		key={s.label}
		href={s.href}
		target={s.href.startsWith("http") ? "_blank" : undefined}
		rel={s.href.startsWith("http") ? "noreferrer" : undefined}
		onMouseEnter={() => setActiveSocial(s.label)}
		onMouseLeave={() => setActiveSocial(null)}
		onFocus={() => setActiveSocial(s.label)}
		onBlur={() => setActiveSocial(null)}
		style={{ "--brand": s.color }}
		className={[
			"group relative inline-flex h-10 w-10 items-center justify-center rounded-xl",
			"border border-black/15 bg-black/5 text-black/70",
			"transition focus:outline-none focus:ring-2 focus:ring-black/20",
		].join(" ")}
		aria-label={s.label}
		>
		{/* hover overlay */}
		<span className="absolute inset-0 rounded-xl bg-[color:var(--brand)] opacity-0 transition-opacity group-hover:opacity-[0.12]" />
		<span className="absolute inset-0 rounded-xl border border-transparent transition-colors group-hover:border-[color:var(--brand)]" />

		<s.Icon className="relative z-[1] h-4 w-4 transition-colors group-hover:text-[color:var(--brand)]" />

		{/*  Tooltip: monté seulement quand actif -> DecryptedText anim direct */}
		{activeSocial === s.label && (
			<span
			className={[
				"absolute left-1/2 top-full mt-2 -translate-x-1/2",
				"rounded-lg border bg-white px-3 py-1 text-xs",
				"shadow-sm whitespace-nowrap",
			].join(" ")}
			style={{ borderColor: s.color, color: s.color }}
			>
			<DecryptedText
				text={s.label}
				animateOn="view"          
				speed={80}
				maxIterations={24}
				sequential
				revealDirection="start"
				parentClassName="font-semibold tracking-wide"
				encryptedClassName="opacity-50"
				characters="ABCD1234!?"
			/>
			</span>
		)}
		</a>
	))}
	</div>


	</div>

		</div>
			<p className="mt-6 text-center text-sm text-black/45">
			Expertise, integrity and innovation: we support our clients in the realization of their
			most ambitious projects. Based on a human-centered approach, we do everything possible to
			offer sustainable and high-quality solutions. Your success is our priority.
			</p>
		</div>
		</footer>
	);
	};

	export default Footer;
