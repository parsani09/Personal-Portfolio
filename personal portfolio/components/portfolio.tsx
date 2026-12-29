"use client";

import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Braces,
  Check,
  Code2,
  Command,
  Database,
  ExternalLink,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Moon,
  Palette,
  Send,
  Server,
  ShoppingBag,
  Sun,
  WalletCards,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import type { FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";

type ProjectCategory = "Frontend" | "Backend" | "Full Stack";
type Project = {
  title: string;
  category: ProjectCategory;
  summary: string;
  suggestedStack: string[];
  icon: typeof Code2;
  accent: string;
  screen: string;
};

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    detail: "Interfaces, component systems, and the details in between.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    detail: "Application logic, APIs, and server-side foundations.",
    skills: ["Node.js", "Express.js", "Python", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    detail: "Structured and document-oriented data, shaped for real use.",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & craft",
    icon: Workflow,
    detail: "The everyday tools for shaping and shipping an idea.",
    skills: ["Git", "GitHub", "VS Code", "Figma"],
  },
];

const projects: Project[] = [
  {
    title: "Personal Portfolio",
    category: "Frontend",
    summary: "A personal web home with room for selected work, a clear point of view, and an easy way to connect.",
    suggestedStack: ["Next.js", "TypeScript", "Tailwind"],
    icon: Command,
    accent: "violet",
    screen: "Portfolio / 01",
  },
  {
    title: "E-commerce Website",
    category: "Full Stack",
    summary: "A commerce concept for browsing a catalog, viewing product details, and moving through a considered checkout.",
    suggestedStack: ["React", "Node.js", "MongoDB"],
    icon: ShoppingBag,
    accent: "blue",
    screen: "Store / Catalog",
  },
  {
    title: "Admin Dashboard",
    category: "Frontend",
    summary: "A dashboard concept that brings key account information and everyday actions into one clear workspace.",
    suggestedStack: ["React", "Charts", "REST API"],
    icon: Activity,
    accent: "cyan",
    screen: "Overview / Today",
  },
  {
    title: "Weather Application",
    category: "Frontend",
    summary: "A weather experience concept focused on quick forecasts, local conditions, and useful daily context.",
    suggestedStack: ["JavaScript", "REST API", "CSS"],
    icon: Globe2,
    accent: "blue",
    screen: "Forecast / 7 days",
  },
  {
    title: "Expense Tracker",
    category: "Full Stack",
    summary: "A finance tool concept for recording spending and understanding monthly patterns at a glance.",
    suggestedStack: ["React", "Express", "MongoDB"],
    icon: WalletCards,
    accent: "violet",
    screen: "Balance / Monthly",
  },
  {
    title: "Student Management",
    category: "Full Stack",
    summary: "A management concept for organizing student records, course information, and administrative workflows.",
    suggestedStack: ["Node.js", "MySQL", "REST API"],
    icon: GraduationCap,
    accent: "cyan",
    screen: "Students / Records",
  },
  {
    title: "CRM System",
    category: "Full Stack",
    summary: "A CRM concept for tracking contacts, keeping notes together, and following up with confidence.",
    suggestedStack: ["Next.js", "Express", "MongoDB"],
    icon: Layers3,
    accent: "blue",
    screen: "Pipeline / Leads",
  },
  {
    title: "Inventory Management",
    category: "Backend",
    summary: "An inventory concept for keeping products, stock levels, and movement records in sync.",
    suggestedStack: ["Python", "MySQL", "REST API"],
    icon: Boxes,
    accent: "violet",
    screen: "Stock / Items",
  },
  {
    title: "Invoice & Billing",
    category: "Full Stack",
    summary: "A billing concept for creating invoices, following payment status, and keeping client details organized.",
    suggestedStack: ["React", "Node.js", "MySQL"],
    icon: Braces,
    accent: "cyan",
    screen: "Invoices / Open",
  },
  {
    title: "ERP Management",
    category: "Full Stack",
    summary: "An ERP concept exploring a unified view of operational workflows across a growing organization.",
    suggestedStack: ["Next.js", "Node.js", "MySQL"],
    icon: Workflow,
    accent: "blue",
    screen: "Workspace / Modules",
  },
];

const processSteps = [
  { number: "01", title: "Research & planning", icon: Globe2, detail: "Clarify the people, needs, and constraints before choosing a direction." },
  { number: "02", title: "UI/UX design", icon: Palette, detail: "Shape the flow, hierarchy, and visual language into a usable system." },
  { number: "03", title: "Frontend development", icon: Code2, detail: "Build responsive interfaces with accessibility and interaction in mind." },
  { number: "04", title: "Backend development", icon: Server, detail: "Create clear application logic and APIs for the product's real needs." },
  { number: "05", title: "Database integration", icon: Database, detail: "Model and connect the data that supports the experience." },
  { number: "06", title: "Testing & deployment", icon: Zap, detail: "Check important flows, refine the details, and prepare a reliable release." },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 0.68, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  number,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  number: string;
  title: string;
  accent?: string;
  description?: string;
}) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow-index">{number}</span>
        {eyebrow}
        <span className="eyebrow-rule" />
      </p>
      <h2>
        {title} {accent && <span className="serif-accent">{accent}</span>}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <div
      className={`project-preview project-preview-${project.accent}`}
      role="img"
      aria-label={`Illustrative concept thumbnail for ${project.title}; not a completed project screenshot`}
    >
      <span className="preview-orbit preview-orbit-one" />
      <span className="preview-orbit preview-orbit-two" />
      <div className="preview-window">
        <div className="preview-window-bar">
          <span /><span /><span />
          <small>{project.screen}</small>
        </div>
        <div className="preview-window-content">
          <div className="preview-sidebar"><i /><i /><i /><i /></div>
          <div className="preview-board">
            <div className="preview-heading"><span /><i /></div>
            <div className="preview-metric"><b /><b /><b /></div>
            <div className="preview-chart">
              <div className="preview-chart-label"><Icon size={18} strokeWidth={1.6} /><span /></div>
              <div className="preview-chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </div>
      <span className="preview-coordinate" aria-hidden="true">IP — 0{projects.indexOf(project) + 1}</span>
      <span className="project-placeholder-stamp">CONCEPT SLOT</span>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Reveal className="project-card" delay={(index % 3) * 0.07}>
      <ProjectPreview project={project} />
      <div className="project-card-content">
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span>{String(index + 1).padStart(2, "0")} / 10</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-stack-label">SUGGESTED STACK — CONFIRM AFTER BUILDING</div>
        <div className="project-stack">
          {project.suggestedStack.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <span className="project-action-disabled" aria-disabled="true" title="Add a real demo URL after this project is completed.">
            Live demo <ArrowUpRight size={14} />
          </span>
          <span className="project-action-disabled" aria-disabled="true" title="Add a real GitHub repository URL after this project is completed.">
            Source <GithubMark size={14} />
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [status, setStatus] = useState<{ kind: "success" | "error" | "sending"; text: string } | null>(null);
  const [year, setYear] = useState(2026);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("irshad-portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    setYear(new Date().getFullYear());

    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("irshad-portfolio-theme", theme);
  }, [theme]);

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus({ kind: "sending", text: "Sending your message…" });
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setStatus({
          kind: "error",
          text: result.message ?? "Your message could not be sent. Please email me directly.",
        });
        return;
      }
      form.reset();
      setStatus({ kind: "success", text: result.message ?? "Your message was sent." });
    } catch {
      setStatus({
        kind: "error",
        text: "The email service could not be reached. Please try again or email me directly.",
      });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div id="portfolio" data-theme={theme}>
        <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
        <a className="skip-link" href="#main">Skip to content</a>

        <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
          <nav className="nav-shell" aria-label="Main navigation">
            <a className="brand" href="#home" aria-label="Irshad Parsani, home">
              <span className="brand-monogram">I<span>P</span></span>
              <span className="brand-word">IRSHAD<span>.</span></span>
            </a>
            <div className="desktop-nav">
              {navigation.map(([label, href]) => (
                <a className="nav-link" href={href} key={href}>{label}</a>
              ))}
              <button
                className="theme-toggle"
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </nav>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="mobile-nav"
                id="mobile-navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: "easeInOut" }}
              >
                {navigation.map(([label, href], index) => (
                  <motion.a
                    href={href}
                    key={href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.035 }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}<ArrowUpRight size={15} />
                  </motion.a>
                ))}
                <button
                  className="mobile-theme-toggle"
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                  Switch to {theme === "dark" ? "light" : "dark"} mode
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="main">
          <section className="hero-section section-shell" id="home" aria-labelledby="hero-title">
            <div className="hero-grid">
              <div className="hero-copy">
                <motion.p
                  className="eyebrow hero-eyebrow"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12 }}
                >
                  <span className="availability-dot" />
                  AVAILABLE FOR SELECT OPPORTUNITIES
                </motion.p>
                <motion.h1
                  id="hero-title"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 0.68, 0, 1] }}
                >
                  Building digital<br />
                  experiences that<br />
                  <span className="hero-gradient-text">make an impact.</span>
                </motion.h1>
                <motion.div
                  className="hero-role"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.52, duration: 0.6 }}
                >
                  <span>IRSHAD PARSANI</span><i /> Full Stack Developer &amp; Frontend Developer
                </motion.div>
                <motion.p
                  className="hero-description"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.56, duration: 0.65 }}
                >
                  I build modern web experiences that bring thoughtful interfaces and useful software together — from the first sketch to the working product.
                </motion.p>
                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.66, duration: 0.6 }}
                >
                  <a className="button button-primary" href="#projects">
                    View my work <ArrowDownRight size={16} />
                  </a>
                  <a className="button button-quiet" href="#contact">
                    Let’s talk <ArrowUpRight size={16} />
                  </a>
                </motion.div>
                <motion.div
                  className="hero-social-row"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.86 }}
                >
                  <a className="hero-social" href="https://github.com/parsani09" target="_blank" rel="noreferrer">
                    <GithubMark size={15} /> GitHub <ExternalLink size={11} />
                  </a>
                  <a className="hero-social" href="mailto:parsaniirshad358@gmail.com">
                    <Mail size={15} /> Email <ExternalLink size={11} />
                  </a>
                  <span className="hero-study">BCA · SILVER OAK UNIVERSITY</span>
                </motion.div>
              </div>

              <motion.div
                className="hero-visual"
                aria-label="Developer-inspired interface illustration"
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 0.68, 0, 1] }}
              >
                <div className="visual-coordinate coordinate-top">IDEAS IN / IMPACT OUT</div>
                <div className="visual-grid" />
                <motion.div
                  className="visual-orb"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 54, ease: "linear", repeat: Infinity }}
                >
                  <span className="orb-ring ring-a" />
                  <span className="orb-ring ring-b" />
                  <span className="orb-core"><Code2 size={35} strokeWidth={1.2} /></span>
                  <span className="orb-satellite" />
                </motion.div>
                <div className="code-window">
                  <div className="code-window-bar">
                    <div className="window-dots"><i /><i /><i /></div>
                    <span>irshad / portfolio.tsx</span>
                    <Command size={13} />
                  </div>
                  <div className="code-lines" aria-hidden="true">
                    <p><i>01</i><b>const</b> builder = <em>&quot;Irshad&quot;</em>;</p>
                    <p><i>02</i><b>const</b> focus = [</p>
                    <p><i>03</i><span className="code-indent" /><em>&quot;frontend&quot;</em>,</p>
                    <p><i>04</i><span className="code-indent" /><em>&quot;full stack&quot;</em></p>
                    <p><i>05</i>];</p>
                    <p><i>06</i><b>return</b> impact;</p>
                  </div>
                  <div className="code-window-footer"><span><span className="availability-dot" /> BUILDING SOMETHING USEFUL</span><span>UTF—8</span></div>
                </div>
                <div className="visual-float float-stack"><Layers3 size={15} /><span>Thoughtful stack</span></div>
                <div className="visual-float float-craft"><span>01 — 06</span><i /> Built with intent</div>
                <div className="visual-coordinate coordinate-bottom">RESEARCH · DESIGN · DEVELOP</div>
              </motion.div>
            </div>
            <a className="hero-scroll" href="#about"><span /> SCROLL TO EXPLORE</a>
            <span className="hero-side-label">DIGITAL CRAFT / 2026</span>
          </section>

          <section className="section-shell about-section" id="about" aria-labelledby="about-title">
            <SectionHeading eyebrow="A BIT ABOUT ME" number="01" title="Curious about how" accent="good software feels." />
            <div className="about-layout">
              <Reveal className="about-intro">
                <div className="about-photo">
                  <img
                    className="about-photo-image"
                    src="/images/irshad.jpeg"
                    alt="Portrait of Irshad Parsani"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-frame-corner corner-tl" />
                  <span className="photo-placeholder-label">IRSHAD PARSANI<br />FRONTEND · FULL STACK</span>
                  <span className="photo-frame-corner corner-br" />
                </div>
                <p className="about-photo-caption">IRSHAD PARSANI <span>·</span> DEVELOPER IN PROGRESS</p>
              </Reveal>
              <Reveal className="about-story" delay={0.08}>
                <p className="about-lede">
                  I’m interested in the whole experience — the interface people meet, and the system that makes it work.
                </p>
                <p>
                  My focus spans frontend development, full-stack applications, and the design decisions that make software feel natural to use. I enjoy exploring modern web tools, thinking through real-world problems, and turning a clear idea into a useful product.
                </p>
                <p>
                  I’m currently studying for a Bachelor of Computer Applications at Silver Oak University. I’m building my skills through coursework and personal learning, with the goal of growing into a thoughtful developer who can contribute across the stack.
                </p>
                <a className="inline-link" href="#contact">Let’s make something useful <ArrowUpRight size={15} /></a>
              </Reveal>
              <Reveal className="about-note" delay={0.15}>
                <span className="note-index">CURRENT CHAPTER / 2026</span>
                <GraduationCap size={22} strokeWidth={1.5} />
                <h3>Learning by building.</h3>
                <p>BCA · 3rd year · 6th semester</p>
                <p>Silver Oak University</p>
                <span className="note-line" />
                <span className="note-foot">IDEAS ARE BETTER WHEN THEY SHIP.</span>
              </Reveal>
            </div>
          </section>

          <section className="skills-section" id="skills" aria-labelledby="skills-title">
            <div className="section-shell">
              <SectionHeading
                eyebrow="TOOLS OF THE TRADE"
                number="02"
                title="A growing toolkit."
                accent="No fake percentages."
                description="Technologies I’m learning and working with. No proficiency meters — just the tools and the work behind them."
              />
              <div className="skills-grid">
                {skillGroups.map((group, index) => {
                  const Icon = group.icon;
                  return (
                    <Reveal className="skill-panel" delay={index * 0.07} key={group.title}>
                      <div className="skill-panel-top"><span>0{index + 1}</span><Icon size={19} strokeWidth={1.6} /></div>
                      <h3>{group.title}</h3>
                      <p>{group.detail}</p>
                      <div className="skill-chip-list">
                        {group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section-shell projects-section" id="projects" aria-labelledby="projects-title">
            <SectionHeading
              eyebrow="PROJECT IDEAS"
              number="03"
              title="A studio in"
              accent="the making."
              description="Ten project slots to turn into real work. Every thumbnail and stack below is illustrative — replace them with your own builds, screenshots, and links."
            />
            <Reveal className="project-index-bar">
              <span>PROJECT INDEX <i /> 10 CONCEPT SLOTS</span>
              <span>SELECT A DISCIPLINE</span>
            </Reveal>
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              {["All", "Frontend", "Backend", "Full Stack"].map((filter) => (
                <button
                  className={`filter-button ${activeFilter === filter ? "is-active" : ""}`}
                  type="button"
                  key={filter}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === "All" && <span>{projects.length}</span>}
                </button>
              ))}
            </div>
            <AnimatePresence mode="popLayout">
              <motion.div className="projects-grid" layout>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectCard project={project} index={projects.indexOf(project)} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <p className="projects-footnote"><span>✳</span> No completed project links were provided. Demo and source links stay inactive until real URLs are added.</p>
          </section>

          <section className="experience-section" id="experience" aria-labelledby="experience-title">
            <div className="section-shell">
              <SectionHeading
                eyebrow="HOW I APPROACH A BUILD"
                number="04"
                title="From first question"
                accent="to the final check."
                description="A repeatable process for turning a problem into a considered digital product."
              />
              <div className="process-layout">
                <Reveal className="education-card">
                  <span className="education-kicker"><GraduationCap size={16} /> THE CURRENT CHAPTER</span>
                  <h3>Building a foundation.</h3>
                  <p>Bachelor of Computer Applications</p>
                  <p>Silver Oak University</p>
                  <div className="education-divider" />
                  <span className="education-year">3RD YEAR <i /> 6TH SEMESTER</span>
                  <span className="education-orbit orbit-small" />
                </Reveal>
                <div className="process-list">
                  {processSteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <Reveal className="process-item" delay={(index % 3) * 0.05} key={step.number}>
                        <span className="process-number">{step.number}</span>
                        <span className="process-icon"><Icon size={17} strokeWidth={1.6} /></span>
                        <div className="process-copy"><h3>{step.title}</h3><p>{step.detail}</p></div>
                        <ArrowUpRight className="process-arrow" size={16} />
                      </Reveal>
                    );
                  })}
                </div>
              </div>
              <p className="experience-note">Professional employment and internships were not provided, so this section focuses on education and process instead of invented experience.</p>
            </div>
          </section>

          <section className="section-shell contact-section" id="contact" aria-labelledby="contact-title">
            <div className="contact-layout">
              <Reveal className="contact-copy">
                <p className="eyebrow"><span className="eyebrow-index">05</span> START A CONVERSATION <span className="eyebrow-rule" /></p>
                <h2 id="contact-title">Have a good<br /><span className="serif-accent">problem to solve?</span></h2>
                <p>Tell me what you’re working on, what you’re curious about, or where you need another pair of hands.</p>
                <a className="contact-email" href="mailto:parsaniirshad358@gmail.com">
                  <span><Mail size={17} /> EMAIL</span>
                  parsaniirshad358@gmail.com
                  <ArrowUpRight size={17} />
                </a>
                <div className="contact-socials">
                  <a href="https://github.com/parsani09" target="_blank" rel="noreferrer"><GithubMark size={16} /> GitHub <ExternalLink size={12} /></a>
                  <a href="mailto:parsaniirshad358@gmail.com"><LinkedinMark size={16} /> LinkedIn <span className="social-placeholder">ADD PROFILE URL</span></a>
                </div>
              </Reveal>
              <Reveal className="contact-form-card" delay={0.1}>
                <div className="form-card-heading"><span>YOUR MESSAGE</span><span>ENCRYPTED IN TRANSIT <LockIcon /></span></div>
                <form onSubmit={handleContactSubmit} noValidate>
                  <div className="form-fields-row">
                    <label className="form-field">
                      <span>Name</span>
                      <input autoComplete="name" name="name" type="text" required minLength={2} maxLength={100} placeholder="Your name" />
                    </label>
                    <label className="form-field">
                      <span>Email</span>
                      <input autoComplete="email" name="email" type="email" required maxLength={254} placeholder="you@example.com" />
                    </label>
                  </div>
                  <label className="form-field">
                    <span>Subject</span>
                    <input name="subject" type="text" required minLength={3} maxLength={140} placeholder="What would you like to talk about?" />
                  </label>
                  <label className="form-field">
                    <span>Message</span>
                    <textarea name="message" rows={4} required minLength={10} maxLength={5000} placeholder="A little context goes a long way…" />
                  </label>
                  <label className="honeypot" aria-hidden="true">
                    Leave this field empty
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                  <div className="form-submit-row">
                    <button className="button button-primary submit-button" type="submit" disabled={status?.kind === "sending"}>
                      {status?.kind === "sending" ? "Sending…" : "Send message"}
                      {status?.kind === "success" ? <Check size={16} /> : <Send size={15} />}
                    </button>
                    <span className="form-privacy">Your details are used only to reply.</span>
                  </div>
                  {status && (
                    <p className={`form-status form-status-${status.kind}`} role="status" aria-live="polite">
                      {status.kind === "success" && <Check size={15} />}
                      {status.text}
                    </p>
                  )}
                </form>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="section-shell footer-main">
            <a className="brand" href="#home" aria-label="Back to Irshad Parsani, home">
              <span className="brand-monogram">I<span>P</span></span>
              <span className="brand-word">IRSHAD<span>.</span></span>
            </a>
            <p>Thoughtful code. Useful by design.</p>
            <a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={17} /></a>
          </div>
          <div className="section-shell footer-bottom">
            <span>© {year} IRSHAD PARSANI</span>
            <div className="footer-nav">{navigation.slice(1).map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div>
            <a href="mailto:parsaniirshad358@gmail.com">EMAIL ME <ArrowUpRight size={12} /></a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

function LockIcon() {
  return <span className="lock-icon" aria-hidden="true">TLS</span>;
}

function GithubMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5z" />
    </svg>
  );
}

function LinkedinMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.56 9h3.56v11.45H3.56V9zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}
