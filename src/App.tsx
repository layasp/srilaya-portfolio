import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Moon,
  Phone,
  Printer,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP_ITEMS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  SKILL_GROUPS,
} from "./data/portfolioData";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Agentic AI & ML",
  "Full-Stack Web & Mobile",
  "Data & NLP",
];

export default function App() {
  const [dark, setDark] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [selectedCertTab, setSelectedCertTab] = useState<string>("All");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const visibleCertGroups =
    selectedCertTab === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((g) => g.category === selectedCertTab);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="min-h-screen">
      {/* Top Sticky Glass Navigation (Hidden when Printing) */}
      <header className="no-print sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-black text-white">
              SP
            </span>
            <span>Srilaya S P</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#experience" className="hover:text-indigo-600 transition">Experience</a>
            <a href="#projects" className="hover:text-indigo-600 transition">Projects</a>
            <a href="#skills" className="hover:text-indigo-600 transition">Skills</a>
            <a href="#education" className="hover:text-indigo-600 transition">Education</a>
            <a href="#leadership" className="hover:text-indigo-600 transition">Leadership</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-indigo-600 transition cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Save PDF / Print</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-14 print-reset">
        {/* 1. HERO / RESUME HEADER */}
        <section className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 shadow-sm print-reset">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="no-print inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Open to AI / ML & Software Engineering Opportunities</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  {PROFILE.name}
                </h1>
                <p className="mt-1.5 text-base sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                  {PROFILE.headline}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.subHeadline}
              </p>

              {/* Contact & Social Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 font-medium hover:border-indigo-500 transition"
                >
                  <Code2 className="h-4 w-4" />
                  <span>github.com/layasp</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 font-medium hover:border-indigo-500 transition"
                >
                  <ExternalLink className="h-4 w-4 text-sky-600" />
                  <span>linkedin.com/in/srilaya-s-p</span>
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 font-medium hover:border-indigo-500 transition cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-indigo-600" />
                  <span>{PROFILE.email}</span>
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 no-print" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60 no-print" />
                  )}
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-rose-500" />
                  <span>{PROFILE.location} • English & Tamil</span>
                </span>
              </div>
            </div>
          </div>

          {/* Key Metric Cards */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {PROFILE.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-4 print-reset"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {st.label}
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {st.value}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{st.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. EXPERIENCE */}
        <section id="experience" className="space-y-5 scroll-mt-20">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-indigo-600" />
            <h2 className="text-2xl font-bold tracking-tight">Industry Experience</h2>
          </div>

          {EXPERIENCE.map((exp) => (
            <div
              key={exp.organization}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm print-reset print-break-inside-avoid"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    {exp.organization} • {exp.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc pl-5">
                {exp.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* 3. PROJECTS PORTFOLIO */}
        <section id="projects" className="space-y-5 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold tracking-tight">Featured Engineering & AI Projects</h2>
            </div>

            {/* Category Filter Pills */}
            <div className="no-print flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-indigo-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm hover:border-indigo-500/60 hover:shadow-md transition print-reset print-break-inside-avoid"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {proj.category} • {proj.period}
                      </span>
                      <h3 className="mt-1 text-lg font-bold group-hover:text-indigo-600 transition">
                        {proj.title}
                      </h3>
                    </div>

                    <div className="no-print flex items-center gap-1.5 shrink-0">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Live Deployment"
                          className="rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:text-indigo-600 transition"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="GitHub Repository"
                        className="rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:text-indigo-600 transition"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-[var(--text-primary)]/90">
                    {proj.tagline}
                  </p>

                  {proj.metrics && (
                    <div className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      {proj.metrics}
                    </div>
                  )}

                  <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. TECHNICAL SKILLS */}
        <section id="skills" className="space-y-5 scroll-mt-20 print-break-inside-avoid">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-indigo-600" />
            <h2 className="text-2xl font-bold tracking-tight">Technical Stack</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm print-reset"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. EDUCATION & HONOURS */}
        <section id="education" className="space-y-5 scroll-mt-20 print-break-inside-avoid">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-indigo-600" />
            <h2 className="text-2xl font-bold tracking-tight">Education & Academic Honours</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm print-reset"
              >
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {edu.period}
                </div>
                <h3 className="mt-1 text-base font-bold leading-snug">{edu.degree}</h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
                <div className="mt-2 inline-block rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-semibold">
                  {edu.score}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. LEADERSHIP & SOCIAL IMPACT */}
        <section id="leadership" className="space-y-5 scroll-mt-20 print-break-inside-avoid">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-indigo-600" />
            <h2 className="text-2xl font-bold tracking-tight">Leadership, Governance & Advocacy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEADERSHIP_ITEMS.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm print-reset"
              >
                <h3 className="text-base font-bold">{item.role}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. CERTIFICATIONS */}
        <section className="space-y-5 scroll-mt-20 print-break-inside-avoid">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-indigo-600" />
              <h2 className="text-2xl font-bold tracking-tight">Verified Certifications (18)</h2>
            </div>

            <div className="no-print flex flex-wrap gap-1.5">
              {["All", ...CERTIFICATIONS.map((c) => c.category)].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedCertTab(tab)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    selectedCertTab === tab
                      ? "bg-indigo-600 text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleCertGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm print-reset"
              >
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  <BookOpen className="h-4 w-4" />
                  <span>{group.category}</span>
                </h3>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm">
                  {group.items.map((cert) => (
                    <li key={cert.title} className="leading-snug">
                      <span className="font-semibold">{cert.title}</span>
                      <span className="block text-xs text-[var(--text-muted)]">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-[var(--border-subtle)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>© {new Date().getFullYear()} Srilaya S P • Built with React, TypeScript & Tailwind CSS v4</p>
      </footer>
    </div>
  );
}