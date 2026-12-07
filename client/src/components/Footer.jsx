export function Footer() {
  return (
    <footer className="border-t border-rule py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © 2026 Shreyasi Dutta. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.1em]">
          {/* <a
            href="https://github.com/Shreyasi53"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-muted hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shreyasi-duttaaa/"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-muted hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="[RESUME URL OR /resume.pdf]"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-muted hover:text-ink transition-colors"
          >
            Resume
          </a> */}
          <a href="#home" className="editorial-link text-accent transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
