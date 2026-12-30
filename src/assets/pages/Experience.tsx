import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const allExperiences = [
    {
        number: "01",
        role: "Fullstack Developer",
        company: "Cloudhouse Technology",
        location: "Thrissur, Kerala",
        period: "2025 — 2026",
        type: "Full-Time",
        description: "Worked as a Full Stack Developer with a primary focus on frontend development, building responsive enterprise SaaS applications using React, TypeScript, Tailwind CSS, Redux Toolkit, and REST APIs while collaborating with cross-functional teams.",
        tech: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "REST APIs","GO Lang","Echo","Hero UI", "Agile Methodologies"],
        achievements: ["Lead Frontend Developer", "Enterprise Scale Architecture"]
    },
    {
        number: "02",
        role: "Fullstack Developer Intern",
        company: "Luminar TechnoHub",
        location: "Kochi, Kerala",
        period: "2024 — 2025",
        type: "Internship",
        description: " Worked as a Full Stack Developer Intern, building and maintaining dynamic web applications using Python, Django, MySQL, JavaScript, HTML, and CSS while collaborating in an Agile software development environment.",
        tech: ["Python", "Django", "HTML", "CSS", "Bootstrap","JAVASCRIPT","React","DRF","MYSQL","SQLITE","REST API","GIT","GITHUB"],
        achievements: ["Best Intern Award", "Design System Lead"]
    },
];

const Experience = () => {
    const container = useRef<HTMLElement>(null);
    const journeyListRef = useRef<HTMLDivElement>(null);
    const [showAll, setShowAll] = useState(false);

    const displayedExperiences = showAll ? allExperiences : allExperiences.slice(0, 4);

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (prefersReducedMotion) {
                gsap.set(
                    [
                        ".exp-header",
                        ".exp-milestone-card",
                        ".exp-number-badge",
                        ".exp-timeline-line-growth",
                    ],
                    { opacity: 1, y: 0, scale: 1, height: "100%" }
                );
                return;
            }

            // Header reveal
            gsap.fromTo(
                ".exp-header",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: container.current,
                        start: "top 75%",
                    },
                }
            );

            // Timeline line growth on scroll + reveal cards when the line reaches each dot
            if (journeyListRef.current) {
                const cards = gsap.utils.toArray<HTMLElement>(".exp-milestone-card");
                const dots = gsap.utils.toArray<HTMLElement>(".exp-dot");
                const lineTrack = journeyListRef.current.querySelector<HTMLElement>(".exp-timeline-track");

                // Only show the first card initially; hide subsequent cards & dots until the line reaches them
                cards.forEach((card, i) => {
                    gsap.set(card, i === 0 ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 });
                });
                dots.forEach((dot, i) => {
                    gsap.set(dot, i === 0 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 });
                });

                // Track revealed state so animations only trigger on threshold crossings
                const revealed = cards.map((_, i) => i === 0);

                // First card entrance when section enters view
                if (cards[0]) {
                    gsap.fromTo(
                        cards[0],
                        { y: 40, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.8,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: journeyListRef.current,
                                start: "top 75%",
                            },
                        }
                    );
                }

                gsap.fromTo(
                    ".exp-timeline-line-growth",
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: journeyListRef.current,
                            start: "top 65%",
                            end: "bottom 75%",
                            scrub: 0.5,
                            onUpdate: (self) => {
                                if (!lineTrack) return;
                                const trackRect = lineTrack.getBoundingClientRect();
                                const trackHeight = trackRect.height || 1;

                                dots.forEach((dot, i) => {
                                    if (i === 0) return;
                                    const dotRect = dot.getBoundingClientRect();
                                    const dotCenter = dotRect.top + dotRect.height / 2 - trackRect.top;
                                    const threshold = Math.min(0.98, Math.max(0.05, dotCenter / trackHeight));
                                    const shouldShow = self.progress >= threshold;

                                    if (shouldShow && !revealed[i]) {
                                        revealed[i] = true;
                                        gsap.to(dot, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)", overwrite: "auto" });
                                        if (cards[i]) {
                                            gsap.to(cards[i], { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", overwrite: "auto" });
                                        }
                                    } else if (!shouldShow && revealed[i]) {
                                        revealed[i] = false;
                                        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in", overwrite: "auto" });
                                        if (cards[i]) {
                                            gsap.to(cards[i], { y: 50, opacity: 0, duration: 0.35, ease: "power2.in", overwrite: "auto" });
                                        }
                                    }
                                });
                            },
                        },
                    }
                );
            }
        },
        { scope: container, dependencies: [displayedExperiences] }
    );

    return (
        <section
            id="experience"
            ref={container}
            className="relative py-36 overflow-hidden"
            style={{ padding: "144px 48px", background: "transparent" }}
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="exp-header mb-16 lg:mb-20">
                    <div className="flex items-center gap-4 mb-6">
                        <div
                            className="w-14 h-px"
                            style={{
                                background: "var(--primary)",
                                boxShadow: "0 0 8px var(--primary-glow)",
                            }}
                        />
                        <span
                            className="text-xs font-bold tracking-[0.4em] uppercase"
                            style={{
                                color: "var(--primary)",
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                            }}
                        >
                            Career Path
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <h2
                            className="text-[clamp(2.5rem,5vw,5.5rem)] font-bold uppercase leading-[0.88] tracking-tight"
                            style={{
                                color: "var(--text)",
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                            }}
                        >
                            Experience &<br />
                            <span
                                style={{
                                    fontStyle: "italic",
                                    background:
                                        "linear-gradient(135deg, var(--text-muted) 0%, rgba(0, 0, 0, 0.45) 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                History
                            </span>
                        </h2>
                        <p
                            className="text-lg font-light leading-relaxed max-w-sm lg:text-right"
                            style={{
                                color: "var(--text-muted)",
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: "18px",
                            }}
                        >
                            Partnering with industry leaders to build products that define the digital landscape.
                        </p>
                    </div>
                </div>

                {/* Alternating Timeline */}
                <div ref={journeyListRef} className="relative w-full">
                    {/* Central Line Track */}
                    <div
                        className="exp-timeline-track absolute left-3 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] rounded-full pointer-events-none"
                        style={{ background: "var(--glass-border)" }}
                        aria-hidden="true"
                    >
                        <div
                            className="exp-timeline-line-growth w-full h-full origin-top rounded-full"
                            style={{
                                background: "var(--primary)",
                                boxShadow: "0 0 10px var(--primary-glow)",
                            }}
                        />
                    </div>

                    {/* Milestone Items */}
                    {displayedExperiences.map((exp, index) => {
                        const isEven = index % 2 === 0; // index 0 -> Left, index 1 -> Right
                        return (
                            <div
                                key={index}
                                className="relative w-full mb-12 md:mb-16 last:mb-0 flex flex-col md:flex-row items-stretch"
                            >
                                {/* Milestone Dot on Line */}
                                <div
                                    className="exp-dot absolute left-3 md:left-1/2 -translate-x-1/2 top-5 w-4 h-4 rounded-full z-10 pointer-events-none"
                                    style={{
                                        border: "2px solid var(--primary)",
                                        background: "var(--background)",
                                        boxShadow: "0 0 12px var(--primary-glow)",
                                    }}
                                    aria-hidden="true"
                                >
                                    <div
                                        className="w-1.5 h-1.5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                        style={{ background: "var(--primary)" }}
                                    />
                                </div>

                                {/* Milestone Item */}
                                <div
                                    className={`w-full pl-10 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                                        isEven ? "md:mr-auto" : "md:ml-auto"
                                    }`}
                                >
                                    <article
                                        className="exp-milestone-card group relative p-2 sm:p-4 transition-all duration-300 cursor-default"
                                        style={{
                                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                                        }}
                                    >
                                        <div className="flex flex-col gap-5">
                                            {/* Meta Header */}
                                            <div
                                                className="flex flex-wrap items-center justify-between gap-4 pb-4"
                                                style={{ borderBottom: "1px solid var(--glass-border)" }}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span
                                                        className="exp-number-badge font-bold text-xs px-2.5 py-1 rounded-md tracking-wider flex items-center justify-center select-none"
                                                        style={{
                                                            background: "rgba(2, 132, 199, 0.1)",
                                                            border: "1px solid rgba(2, 132, 199, 0.25)",
                                                            color: "var(--primary)",
                                                        }}
                                                    >
                                                        {exp.number || `0${index + 1}`}
                                                    </span>
                                                    <div className="flex flex-col">
                                                        <span
                                                            className="text-sm font-semibold"
                                                            style={{ color: "var(--text)" }}
                                                        >
                                                            @{exp.company}
                                                        </span>
                                                        {exp.location && (
                                                            <span
                                                                className="text-xs font-medium"
                                                                style={{ color: "var(--text-muted)" }}
                                                            >
                                                                {exp.location}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <span
                                                    className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                                    style={{
                                                        background: "rgba(2, 132, 199, 0.1)",
                                                        border: "1px solid rgba(2, 132, 199, 0.25)",
                                                        color: "var(--primary)",
                                                    }}
                                                >
                                                    {exp.period}
                                                </span>
                                            </div>

                                            {/* Main Info */}
                                            <div>
                                                <h3
                                                    className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 transition-colors duration-300"
                                                    style={{ color: "var(--text)" }}
                                                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                                                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
                                                >
                                                    {exp.role}
                                                </h3>
                                                <p
                                                    className="text-base font-light leading-relaxed"
                                                    style={{ color: "var(--text-muted)", fontSize: "16px" }}
                                                >
                                                    {exp.description}
                                                </p>
                                            </div>

                                            {/* Tech Stack */}
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {exp.tech.map((t) => (
                                                    <span
                                                        key={t}
                                                        className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
                                                        style={{
                                                            background: "rgba(2, 132, 199, 0.08)",
                                                            border: "1px solid rgba(2, 132, 199, 0.2)",
                                                            color: "var(--primary)",
                                                        }}
                                                    >
                                                        <span
                                                            className="w-1 h-1 rounded-full"
                                                            style={{ background: "var(--primary)" }}
                                                            aria-hidden="true"
                                                        />
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Show more button if needed */}
                {allExperiences.length > 4 && (
                    <div className="mt-16 flex justify-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="group flex items-center gap-4 text-xs font-bold tracking-[0.3em] uppercase cursor-none"
                            style={{ color: "var(--text-muted)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                        >
                            <span className="pb-1" style={{ borderBottom: "1px solid var(--glass-border)" }}>
                                {showAll ? "Show Less" : "Explore All History"}
                            </span>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Experience;
