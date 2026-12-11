import { useMemo, useState } from 'react';
import { SectionShell } from '../components/SectionShell';
import { Reveal } from '../components/Reveal';

const ACHIEVEMENTS = [
  {
    id: 'credence',
    date: '02/12/2026',
    sortDate: '2026-12-02',
    hackathon: 'Paradigm Shift 2026 · 12-Hr Overnight Hackathon · IEEE SB, JGEC',
    result: 'Winner · 1st Place',
    team: 'SSD',
    projectName: 'Credence',
    summary:
      'Secured 1st Place with Team SSD at Paradigm Shift 2026, a 12-hour overnight hackathon organized by the IEEE Student Branch at Jalpaiguri Government Engineering College. Built Credence to strengthen trust in government document verification using blockchain-backed integrity and verification.',
    stack: ['Node.js', 'PostgreSQL'],
    image: '/achievements/credence.png',
    imageAlt: 'Credence document verification screenshot',
    links: {
      demo: 'https://web-credence.vercel.app/',
      github: 'https://github.com/Shreyasi53/credence',
      linkedin: 'https://lnkd.in/p/djbEqTWy',
    },
  },
  {
    id: 'loki',
    date: '09/10/2026',
    sortDate: '2026-10-09',
    hackathon: 'SIH Internal Round',
    result: 'Top 18 Finalist',
    projectName: 'Loki',
    summary:
      'Unified log processing framework for ingesting, parsing, normalizing, validating, enriching, and monitoring security and infrastructure logs with Node.js, Elasticsearch, Kibana, and AI-assisted parser generation.',
    stack: ['Node.js', 'Express', 'Elasticsearch', 'Kibana'],
    image: '/achievements/loki.png',
    imageAlt: 'Loki log processing framework screenshot',
    imageContain: true,
    links: {
      docs: 'https://loki.devloper.xyz/',
      github: 'https://github.com/Shreyasi53/Loki',
      linkedin: 'https://lnkd.in/p/dmA4pz23',
    },
  },
  {
    id: 'homestay-helper',
    date: '05/09/2026',
    sortDate: '2026-09-05',
    hackathon: 'GDG Code for Communities: Toy Train Edition · GDG Siliguri',
    result: '3rd Runner-Up',
    projectName: 'HomestayHelper',
    summary:
      'An offline-first PWA designed to help homestay hosts in villages manage guests, bookings, finances, communication, listings, and daily hosting tasks with minimal internet connectivity.',
    stack: [
      'React',
      'Tailwind CSS',
      'IndexedDB',
      'PWA',
      'ONNX Runtime',
      'Gemma',
    ],
    image: '/achievements/homestay-helper.jpg',
    imageAlt: 'HomestayHelper mobile dashboard screenshot',
    imageContain: true,
    links: {
      github: 'https://github.com/Shreyasi53/HomestayHelper',
      linkedin: 'https://lnkd.in/p/dirtnFJY',
    },
  },
  {
    id: 'swachh-nagar',
    date: '17/09/2025',
    sortDate: '2025-09-17',
    hackathon: 'SIH 2025 Internal Hackathon · Siliguri Institute of Technology',
    result: '1st Runner-Up',
    team: 'The Black Pearl',
    projectName: 'Swachh Nagar',
    summary:
      'Secured 1st Runner-Up among 50+ teams at the SIH 2025 Internal Hackathon at Siliguri Institute of Technology, building Swachh Nagar to help communities report and track civic cleanliness.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/achievements/swachh-nagar.svg',
    imageAlt: 'Swachh Nagar project preview',
    links: {
      demo: 'https://swachh-nagar.netlify.app/',
      linkedin: 'https://lnkd.in/p/djjc5G73',
    },
  },
  {
    id: 'explore-nb',
    date: '04/04/25',
    sortDate: '2025-04-04',
    hackathon: 'Hack-A-Verse · First-Year Hackathon',
    result: "Beginner's Champion",
    team: 'The Black Pearl',
    projectName: 'Explore NB – Travel Guide for North Bengal',
    summary:
      'Explore NB is an AI-powered travel guide built in 24 hours during our college hackathon Hack-A-Verse. The platform helps travelers discover places, routes, food spots, and cultural highlights across North Bengal using a clean and interactive UI.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/achievements/explore-nb.jpg',
    imageAlt: 'Explore NB – Travel Guide for North Bengal screenshot',
    links: {
      demo: 'https://explorenb.netlify.app/',
      github: 'https://github.com/souravxbera/SIT-Hackathon-2025',
      linkedin: 'https://lnkd.in/p/dWy8C4a9',
    },
  },
];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: '1st', label: '1st' },
  { key: 'runner-up', label: 'Runner-up' },
  { key: 'finalist', label: 'Finalist' },
];

function matchesFilter(result, filterKey) {
  if (filterKey === 'all') return true;
  const r = result.toLowerCase();
  if (filterKey === '1st') {
    return (
      r.includes('1st place') ||
      r.includes('winner') ||
      r.includes('first') ||
      r.includes('champion')
    );
  }
  if (filterKey === 'runner-up') return r.includes('runner') || r.includes('2nd');
  if (filterKey === 'finalist') return r.includes('finalist');
  return true;
}

function AchievementFrame({ item }) {
  if (item.image) {
    return (
      <div
        className={`border border-rule overflow-hidden ${
          item.imageContain ? 'bg-[#1B3229]' : 'bg-surface'
        }`}
      >
        <img
          src={item.image}
          alt={item.imageAlt || `${item.projectName} screenshot`}
          width={960}
          height={600}
          loading="lazy"
          className={`w-full h-auto aspect-16/10 block ${
            item.imageContain ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div className="border border-rule bg-surface aspect-16/10 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
        <span className="text-accent font-medium">{item.result}</span>
        <span className="text-muted">{item.date}</span>
      </div>
      <div>
        <p className="font-display text-2xl sm:text-3xl text-ink tracking-tight">
          {item.projectName}
        </p>
        <p className="font-mono text-[11px] text-muted mt-1">[ADD SCREENSHOT]</p>
      </div>
    </div>
  );
}

export function Achievements() {
  const [activeFilter, setActiveFilter] = useState('all');

  const sorted = useMemo(() => {
    return [...ACHIEVEMENTS].sort(
      (a, b) => new Date(b.sortDate).getTime() - new Date(a.sortDate).getTime()
    );
  }, []);

  const filtered = useMemo(() => {
    return sorted.filter((item) => matchesFilter(item.result, activeFilter));
  }, [sorted, activeFilter]);

  return (
    <SectionShell id="achievements" title="Achievements">
      <Reveal>
        <div className="mb-10 pb-4 border-b border-rule flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter achievements by result"
            className="no-print flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.1em]"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer pb-0.5 transition-colors ${
                    isSelected
                      ? 'text-accent border-b border-accent'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <p className="py-8 font-mono text-xs text-muted">No entries match this filter.</p>
      ) : (
        <div className="space-y-16">
          {filtered.map((item, index) => {
            const isReversed = index % 2 === 1;
            const links = item.links
              ? Object.entries(item.links).filter(([, v]) => Boolean(v))
              : [];

            return (
              <Reveal key={item.id}>
                <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start border-b border-rule pb-14 last:border-b-0 last:pb-0">
                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <AchievementFrame item={item} />
                  </div>

                  <div
                    className={`md:col-span-6 space-y-4 ${
                      isReversed ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-medium">
                        {item.result}
                      </span>
                      <span className="font-mono text-xs text-muted shrink-0">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl tracking-tight text-ink">
                      {item.projectName}
                    </h3>

                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink/80">
                      {item.hackathon}
                      {item.team ? ` · Team ${item.team}` : ''}
                    </p>

                    <p className="text-sm leading-relaxed text-muted">{item.summary}</p>

                    {item.stack?.length > 0 ? (
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-xs text-muted">
                        {item.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    ) : null}

                    {links.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs uppercase tracking-[0.1em]">
                        {links.map(([label, url], linkIdx) => (
                          <a
                            key={label}
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className={`editorial-link ${
                              linkIdx === 0
                                ? 'text-accent'
                                : 'text-ink hover:text-accent transition-colors'
                            }`}
                          >
                            {label} ↗
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </SectionShell>
  );
}
