import { Reveal } from '../components/Reveal';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-rule py-16 md:py-24 scroll-mt-16"
    >
      <h2 id="about-heading" className="sr-only">
        About
      </h2>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-[1.7] text-ink">
              <p>
                I&apos;m a third-year Computer Science &amp; Engineering undergraduate at
                Siliguri Institute of Technology, interested in building practical software
                and understanding the engineering behind it.
              </p>

              <p>
                I work primarily with Java, JavaScript, and the MERN stack, with a growing
                focus on backend development, databases, and problem-solving. I enjoy taking
                ideas from concept to implementation, whether it&apos;s building full-stack
                applications, exploring new technologies, or solving algorithmic challenges.
              </p>

              <p>
                Beyond academics, I&apos;m a Technical Member of the{' '}
                <a
                  href="https://www.linkedin.com/company/computer-engineers-society-sit"
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-accent"
                >
                  Computer Engineers&apos; Society (CES)
                </a>
                , where I collaborate with peers on technical events, workshops, and
                community-driven initiatives. I&apos;ve also participated in hackathons, which
                have taught me to think creatively, work under constraints, and turn ideas into
                working solutions.
              </p>

              <p>
                I believe good engineering comes from curiosity, consistent learning, and the
                willingness to build, break, and improve things.
              </p>

            </div>

            <div className="lg:col-span-5">
              <div className="border-t border-rule pt-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted mb-4">
                  Currently
                </h3>
                <dl className="divide-y divide-rule border-b border-rule">
                  <div className="py-3.5 grid grid-cols-3 gap-3">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      Learning
                    </dt>
                    <dd className="col-span-2 text-sm text-ink leading-snug">
                      Java DSA, Database Systems &amp; Backend Engineering
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-3 gap-3">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      Building
                    </dt>
                    <dd className="col-span-2 text-sm text-ink leading-snug">
                      OmniDesk — A multi-channel seller management platform
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-3 gap-3">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      Exploring
                    </dt>
                    <dd className="col-span-2 text-sm text-ink leading-snug">
                      System Design, Backend Architecture &amp; Competitive Programming
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-3 gap-3">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      Involved in
                    </dt>
                    <dd className="col-span-2 text-sm text-ink leading-snug">
                      Computer Engineers&apos; Society · Hackathons · Tech Community
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
