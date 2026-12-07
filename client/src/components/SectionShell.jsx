export function SectionShell({ id, title, children, className = '' }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-rule py-16 md:py-24 scroll-mt-16 ${className}`}
    >
      <h2 id={`${id}-heading`} className="sr-only">
        {title}
      </h2>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
