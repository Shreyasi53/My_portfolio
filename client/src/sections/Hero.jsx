import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-[calc(100svh-3.5rem)] flex items-center py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2.5 font-mono text-xs text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
            </span>
            <span>Open to internships</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.94] tracking-[-0.025em] text-ink">
            Shreyasi Dutta
          </h1>

          <p className="mt-6 text-xl sm:text-2xl font-normal tracking-tight text-ink max-w-2xl">
            3rd-year B.Tech CSE student &amp; full-stack builder
          </p>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
            I build reliable web applications with the MERN stack and PostgreSQL, practice DSA
            in Java, and ship under pressure at hackathons.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] hover:bg-accent transition-colors"
            >
              View work <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-accent hover:text-accent transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-rule flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.1em] text-muted">
            <a
              href="https://github.com/Shreyasi53"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="text-muted hover:text-accent transition-colors"
            >
              <FaGithub aria-hidden="true" className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://www.linkedin.com/in/shreyasi-duttaaa/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="text-muted hover:text-accent transition-colors"
            >
              <FaLinkedin aria-hidden="true" className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&to=shreyasidutta53@gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
              title="Email shreyasidutta53@gmail.com"
              className="text-muted hover:text-accent transition-colors"
            >
              <FaEnvelope aria-hidden="true" className="h-[18px] w-[18px]" />
            </a>
            <a
              href="[RESUME URL OR /resume.pdf]"
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-ink transition-colors"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
