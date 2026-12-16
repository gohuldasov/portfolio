import { useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
    name: string;
    icon: string;
}

interface DomainItem {
    id: string;
    title: string;
    subtitle: string;
    highlights: string[];
    skills: SkillItem[];
}

const expertiseDomains: DomainItem[] = [
    {
        id: "01",
        title: "Programming Languages",
        subtitle: "Writing clean, type-safe, and maintainable logic across full-stack software and automation scripts.",
        highlights: ["Python, Go & Shell Scripting", "Java, C & C++ Systems Logic", "JavaScript (ES6+) & TypeScript", "HTML5 & CSS3 Web Standards"],
        skills: [
            { name: "Python", icon: "🐍" },
            { name: "Go", icon: "🐹" },
            { name: "Java", icon: "☕" },
            { name: "C", icon: "🇨" },
            { name: "C++", icon: "⚡" },
            { name: "Shell Scripting", icon: "🐚" },
            { name: "JavaScript (ES6+)", icon: "🟨" },
            { name: "TypeScript", icon: "📘" },
            { name: "HTML5", icon: "🌐" },
            { name: "CSS3", icon: "🎨" },
        ],
    },
    {
        id: "02",
        title: "Cloud & DevOps Tools",
        subtitle: "Deploying, containerizing, and operating scalable cloud infrastructure with reliable automation workflows.",
        highlights: ["AWS (EC2, S3, IAM, Route 53, CloudWatch)", "Docker Containerization", "CI/CD Fundamentals & Pipelines", "Git, GitHub & Vercel Hosting"],
        skills: [
            { name: "AWS EC2", icon: "☁️" },
            { name: "AWS S3", icon: "🪣" },
            { name: "AWS IAM", icon: "🔐" },
            { name: "Route 53", icon: "🧭" },
            { name: "CloudWatch", icon: "📈" },
            { name: "Docker", icon: "🐳" },
            { name: "CI/CD", icon: "🚀" },
            { name: "Git & GitHub", icon: "🐙" },
            { name: "Vercel", icon: "▲" },
        ],
    },
    {
        id: "03",
        title: "Linux, Web Servers & Security",
        subtitle: "Administering Linux servers, configuring Apache virtual hosts, and hardening web traffic with SSL/TLS.",
        highlights: ["Linux (AlmaLinux) Server Administration", "Users, Permissions, Services & SELinux", "Apache HTTP Server & Virtual Hosts", "SSL/TLS, Let's Encrypt & Certbot"],
        skills: [
            { name: "Linux", icon: "🐧" },
            { name: "AlmaLinux", icon: "💠" },
            { name: "SELinux", icon: "🛡️" },
            { name: "Apache", icon: "🪶" },
            { name: "Virtual Hosts", icon: "🖥️" },
            { name: "SSL/TLS", icon: "🔒" },
            { name: "Let's Encrypt", icon: "📜" },
            { name: "Certbot", icon: "✅" },
            { name: "Windows", icon: "💻" },
        ],
    },
    {
        id: "04",
        title: "Networking & Protocols",
        subtitle: "Configuring DNS routing, secure remote shell access, and core TCP/IP web transport protocols.",
        highlights: ["DNS & Subdomain Configuration", "IP Addressing & TCP/IP Fundamentals", "SSH Secure Server Access", "HTTP/HTTPS & Traffic Redirection"],
        skills: [
            { name: "DNS", icon: "🌐" },
            { name: "TCP/IP", icon: "🔗" },
            { name: "SSH", icon: "🔑" },
            { name: "HTTP/HTTPS", icon: "📡" },
            { name: "IP Addressing", icon: "🔢" },
        ],
    },
    {
        id: "05",
        title: "Backend & RESTful APIs",
        subtitle: "Architecting secure server applications, database models, and RESTful API endpoints built for scale.",
        highlights: ["Django & Django REST Framework", "Echo (Go) High-Performance APIs", "RESTful API Integration & Specs", "Authentication, Middleware & Queries"],
        skills: [
            { name: "Django", icon: "🎸" },
            { name: "Django REST Framework", icon: "🔌" },
            { name: "Echo", icon: "🌊" },
            { name: "REST APIs", icon: "⚡" },
        ],
    },
    {
        id: "06",
        title: "Frontend & UI Frameworks",
        subtitle: "Building dynamic, state-driven interfaces and responsive user experiences with modern design systems.",
        highlights: ["React.js Component Design", "Redux Toolkit State Flow", "Tailwind CSS & Responsive Layouts", "Ant Design, Hero UI & Bootstrap"],
        skills: [
            { name: "React.js", icon: "⚛️" },
            { name: "Redux Toolkit", icon: "🔄" },
            { name: "Tailwind CSS", icon: "💨" },
            { name: "Bootstrap", icon: "🎯" },
            { name: "Hero UI", icon: "✨" },
            { name: "Ant Design", icon: "🐜" },
        ],
    },
    {
        id: "07",
        title: "Databases & Storage",
        subtitle: "Designing relational database schemas, query optimization, and reliable datastore management.",
        highlights: ["PostgreSQL Production Databases", "MySQL Relational Schemas", "SQLite Embedded Datastores", "ORM Query Tuning"],
        skills: [
            { name: "PostgreSQL", icon: "🐘" },
            { name: "MySQL", icon: "🐬" },
            { name: "SQLite", icon: "🗄️" },
        ],
    },
];

interface MarqueeItem {
    name: string;
    iconUrl?: string;
    customIcon?: ReactNode;
}

// Platforms & Languages with their original brand icons for the marquee strip
const marqueeItems: MarqueeItem[] = [
    // Languages
    { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "Go", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg" },
    { name: "Java", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "C", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
    { name: "C++", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
    { name: "Shell Scripting (Bash)", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg" },
    { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "HTML5", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
    { name: "CSS3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    // Platforms
    {
        name: "AWS",
        customIcon: (
            <svg viewBox="0 0 80 48" className="w-9 h-7 sm:w-11 sm:h-8 md:w-14 md:h-11" aria-label="AWS">
                <text
                    x="40"
                    y="24"
                    textAnchor="middle"
                    fill="currentColor"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "24px", letterSpacing: "-0.04em" }}
                >
                    aws
                </text>
                <path
                    d="M14 33c14 9 36 9 50 1"
                    fill="none"
                    stroke="#FF9900"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                />
                <path
                    d="M59 29.5l6.5 3.5-2.5 6.5"
                    fill="none"
                    stroke="#FF9900"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    { name: "Linux", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
    {
        name: "AlmaLinux",
        customIcon: (
            <svg viewBox="0 0 64 64" className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11" aria-label="AlmaLinux">
                <path d="M32 6c3.5 0 6.5 4.2 6.5 9.5 0 4-2.8 8.2-6.5 11.5-3.7-3.3-6.5-7.5-6.5-11.5C25.5 10.2 28.5 6 32 6z" fill="#FF4649" />
                <path d="M56.7 24c1.1 3.3-2 7.5-7 9.1-3.8 1.2-8.7.1-13-2.4 2-4.5 5.1-8.5 8.9-9.7 5-1.6 10 .3 11.1 3z" fill="#0069DA" />
                <path d="M47.3 53c-2.8 2.1-7.8.4-10.9-3.9-2.3-3.2-2.8-8.2-1.7-13.1 4.9.5 9.7 2.2 12 5.4 3.1 4.3 3.4 9.5.6 11.6z" fill="#86DA2F" />
                <path d="M16.7 53c-2.8-2.1-2.5-7.3.6-11.6 2.3-3.2 7.1-4.9 12-5.4 1.1 4.9.6 9.9-1.7 13.1-3.1 4.3-8.1 6-10.9 3.9z" fill="#F7C600" />
                <path d="M7.3 24c1.1-2.7 6.1-4.6 11.1-3 3.8 1.2 6.9 5.2 8.9 9.7-4.3 2.5-9.2 3.6-13 2.4-5-1.6-8.1-5.8-7-9.1z" fill="#1B8EE3" />
            </svg>
        ),
    },
    { name: "Windows", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg" },
    { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "GitHub", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
    { name: "Vercel", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
    // Frameworks
    { name: "Django", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
    {
        name: "Echo",
        customIcon: (
            <svg viewBox="0 0 64 64" className="w-7 h-7 sm:w-9 sm:h-9 md:w-12 md:h-12" aria-label="Echo">
                <circle cx="32" cy="32" r="28" fill="#00ACD7" />
                <path
                    d="M17 34c3-7 8-11 15-11 8 0 13 5 13 11 0 1-.1 2-.3 2.8H22.5c.8 3.3 3.7 5.4 7.7 5.4 3 0 5.5-1 7.6-2.9l3.3 3.7C38.2 45.7 34.4 47 29.8 47 21.5 47 16 41.5 16 34zm5.6-1.8h16.6c-.6-3.2-3.2-5.3-7.2-5.3-4.2 0-8.1 2-9.4 5.3z"
                    fill="#FFFFFF"
                />
            </svg>
        ),
    },
    { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Redux Toolkit", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
    { name: "Tailwind CSS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Bootstrap", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
    { name: "Ant Design", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/antdesign/antdesign-original.svg" },
];

const Expertise = () => {
    const container = useRef<HTMLElement>(null);
    const marqueeTrackRef = useRef<HTMLDivElement>(null);
    const marqueeTween = useRef<gsap.core.Tween | null>(null);
    const [activeDomain, setActiveDomain] = useState<string | null>("01");

    useGSAP(() => {
        // Header reveal
        gsap.fromTo(".expertise-header-new",
            { y: 50, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: { trigger: container.current, start: "top 75%" }
            }
        );

        // Domain rows stagger
        gsap.fromTo(".domain-row",
            { x: -60, opacity: 0 },
            {
                x: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out",
                scrollTrigger: { trigger: ".domains-container", start: "top 75%" }
            }
        );

        // Continuous Marquee Loop
        if (marqueeTrackRef.current) {
            marqueeTween.current = gsap.to(marqueeTrackRef.current, {
                xPercent: -50,
                duration: 34,
                ease: "none",
                repeat: -1,
            });
        }

    }, { scope: container });

    return (
        <section id="expertise" ref={container} className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 text-[var(--text)] overflow-hidden">
            {/* Background Glow Mesh */}
            <div
                className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(2,132,199,0.12) 0%, transparent 70%)",
                    filter: "blur(100px)",
                }}
            />
            <div
                className="absolute bottom-1/4 right-[-5%] w-[400px] h-[400px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)",
                    filter: "blur(80px)",
                }}
            />

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="expertise-header-new mb-10 sm:mb-14 md:mb-20">
                    <div className="flex items-center gap-2.5 sm:gap-4 mb-3 sm:mb-6">
                        <div className="w-8 sm:w-14 h-px bg-[var(--primary)] shadow-[0_0_8px_var(--primary-glow)]" />
                        <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] sm:tracking-[0.4em] uppercase text-[var(--primary)]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            Capabilities & Mastery
                        </span>
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6">
                        <h2 className="text-[clamp(1.9rem,6vw,6.5rem)] font-bold uppercase leading-[0.88] tracking-tight">
                            Technical <br />
                            <span
                                className="italic"
                                style={{
                                    background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >Prowess</span>
                        </h2>
                        <p className="text-[var(--text-muted)] text-xs sm:text-sm md:text-lg font-light leading-relaxed max-w-md lg:text-right">
                            Engineering robust software solutions, building fluid user interfaces, and shaping complete cloud digital experiences.
                        </p>
                    </div>
                </div>

                {/* Domain Showcase */}
                <div className="domains-container mb-10 sm:mb-14 md:mb-20">
                    {expertiseDomains.map((domain, index) => {
                        const isActive = activeDomain === domain.id;
                        return (
                            <div
                                key={domain.id}
                                className="domain-row group"
                                onClick={() => setActiveDomain(isActive ? null : domain.id)}
                                style={{ cursor: "pointer" }}
                            >
                                {/* Main Row */}
                                <div
                                    className="flex items-center justify-between gap-3 py-4 sm:py-6 md:py-10 transition-all duration-500"
                                    style={{
                                        borderTop: index === 0 ? "1px solid var(--glass-border)" : "none",
                                        borderBottom: "1px solid var(--glass-border)",
                                    }}
                                >
                                    <div className="flex items-center gap-3 sm:gap-6 md:gap-10 min-w-0">
                                        <span
                                            className="text-[10px] sm:text-xs font-bold tracking-widest transition-colors duration-300 shrink-0"
                                            style={{
                                                color: isActive ? "var(--primary)" : "var(--text-muted)",
                                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                            }}
                                        >
                                            {domain.id}
                                        </span>

                                        <h3
                                            className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-500"
                                            style={{
                                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                                color: isActive ? "var(--primary)" : "var(--text)",
                                                transform: isActive ? "translateX(8px)" : "translateX(0)",
                                            }}
                                        >
                                            {domain.title}
                                        </h3>
                                    </div>

                                    {/* Toggle Icon */}
                                    <div
                                        className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-500"
                                        style={{
                                            border: "1px solid var(--glass-border)",
                                            background: isActive ? "var(--primary)" : "transparent",
                                            transform: isActive ? "rotate(45deg)" : "rotate(0deg)",
                                        }}
                                    >
                                        <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" viewBox="0 0 14 14" fill="none">
                                            <path d="M7 1V13M1 7H13" stroke={isActive ? "white" : "var(--text-muted)"} strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                <div
                                    className="overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                    style={{
                                        maxHeight: isActive ? "600px" : "0px",
                                        opacity: isActive ? 1 : 0,
                                    }}
                                >
                                    <div className="py-4 sm:py-6 md:py-10 pl-2 sm:pl-4 md:pl-12 flex flex-col gap-4 sm:gap-6 md:gap-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                                            <p className="text-xs sm:text-sm md:text-base font-light leading-relaxed text-[var(--text-muted)]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                                {domain.subtitle}
                                            </p>
                                            <ul className="space-y-1.5 sm:space-y-2.5 md:space-y-3">
                                                {domain.highlights.map((item, idx) => (
                                                    <li key={idx} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-[var(--text)]">
                                                        <span
                                                            className="w-4 sm:w-6 h-px shrink-0"
                                                            style={{
                                                                background: "var(--primary)",
                                                                boxShadow: "0 0 6px var(--primary-glow)",
                                                            }}
                                                        />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Inline Skill Chips */}
                                        <div className="pt-1 sm:pt-2">
                                            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[var(--text-muted)] block mb-2.5 sm:mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                                Core Capabilities
                                            </span>

                                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 md:gap-3">
                                                {domain.skills.map((skill, i) => (
                                                    <div
                                                        key={i}
                                                        className="group/chip flex items-center py-1 px-2.5 sm:py-1.5 sm:px-3.5 md:py-2 md:px-4 rounded-full transition-all duration-300 hover:border-[var(--primary)]"
                                                        style={{
                                                            background: "rgba(255,255,255,0.03)",
                                                            border: "1px solid var(--glass-border)",
                                                        }}
                                                    >
                                                        <span className="text-[10px] sm:text-xs font-semibold text-[var(--text)] tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                                            {skill.name}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Marquee Strip */}
                <div
                    className="mt-8 sm:mt-12 md:mt-16 pt-8 sm:pt-10 md:pt-12 pb-4 sm:pb-6 md:pb-7 -mx-4 sm:-mx-8 md:-mx-16 lg:-mx-24 xl:-mx-40 overflow-hidden"
                    style={{
                        borderTop: "1px solid var(--glass-border)",
                        borderBottom: "1px solid var(--glass-border)",
                    }}
                >
                    <div ref={marqueeTrackRef} className="marquee-track flex items-center gap-6 sm:gap-9 md:gap-12 whitespace-nowrap" style={{ width: "max-content" }}>
                        {[...marqueeItems, ...marqueeItems].map((item, i) => (
                            <div
                                key={i}
                                className="inline-flex items-center"
                            >
                                <div
                                    className="group/icon relative inline-flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-115"
                                    aria-label={item.name}
                                    onMouseEnter={() => marqueeTween.current?.pause()}
                                    onMouseLeave={() => marqueeTween.current?.resume()}
                                >
                                    {/* Small text label over the icon on hover */}
                                    <span
                                        className="pointer-events-none absolute -top-7 sm:-top-9 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover/icon:opacity-100 group-hover/icon:translate-y-0 transition-all duration-200 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase whitespace-nowrap shadow-md z-20"
                                        style={{
                                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                                            background: "var(--text)",
                                            color: "var(--background)",
                                        }}
                                    >
                                        {item.name}
                                    </span>

                                    {item.iconUrl ? (
                                        <img
                                            src={item.iconUrl}
                                            alt={item.name}
                                            className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 object-contain"
                                            loading="lazy"
                                        />
                                    ) : (
                                        item.customIcon
                                    )}
                                </div>
                                <span className="inline-block ml-6 sm:ml-9 md:ml-12 text-[9px] sm:text-xs opacity-20" style={{ color: "var(--text-muted)" }}>◆</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Expertise;