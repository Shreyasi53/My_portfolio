import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa6';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeId, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-accent transition-colors"
        >
          Shreyasi
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`editorial-link font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                      isActive ? 'text-accent' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="h-4 w-px bg-rule" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="text-muted hover:text-accent transition-colors cursor-pointer p-1"
          >
            {theme === 'dark' ? (
              <FaSun aria-hidden="true" className="h-4 w-4" />
            ) : (
              <FaMoon aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="text-muted hover:text-accent transition-colors cursor-pointer p-1"
          >
            {theme === 'dark' ? (
              <FaSun aria-hidden="true" className="h-4 w-4" />
            ) : (
              <FaMoon aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="font-mono text-xs uppercase tracking-[0.12em] text-ink border border-rule px-2.5 py-1 cursor-pointer"
          >
            Menu
          </button>
        </div>
      </nav>
    </header>

      {/* Full-screen mobile menu */}
      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex h-dvh w-full flex-col justify-between overflow-y-auto bg-paper p-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-rule pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.12em] text-ink border border-rule px-2.5 py-1 cursor-pointer"
            >
              Close
            </button>
          </div>

          <ul className="flex flex-col gap-5 my-auto">
            <li>
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl text-ink hover:text-accent transition-colors"
              >
                Home
              </a>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`font-display text-4xl transition-colors ${
                    activeId === link.id ? 'text-accent' : 'text-ink hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-t border-rule pt-4 flex items-center justify-between font-mono text-xs text-muted">
            <span>Siliguri, West Bengal</span>
            <span>Open to internships</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
