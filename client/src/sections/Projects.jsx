import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import { SectionShell } from '../components/SectionShell';
import { Reveal } from '../components/Reveal';

const PROJECTS = [
  {
    id: 'attendify',
    name: 'Attendify – QR Based Attendance System',
    description:
      'A smart attendance management system where teachers generate QR-based sessions and students mark attendance by scanning QR. Includes GPS validation, anti-cheating tab detection, real-time session control, and Excel export for attendance reports.',
    stack: ['React', 'Tailwind CSS', 'Firebase', 'React Native WebView'],
    demoUrl: 'https://attendance-systemmm.netlify.app/',
    githubUrl: 'https://github.com/Shreyasi53/AttendanceSystem',
  },
  {
    id: 'credence',
    name: 'Credence – Signed Document Verification',
    description:
      'A verification platform for digitally signed certificates and government documents backed by a tamper-evident audit trail, supporting single-record verification, issuance, bulk upload, and inspection.',
    stack: ['Node.js', 'PostgreSQL'],
    demoUrl: 'https://web-credence.vercel.app/',
    githubUrl: 'https://github.com/Shreyasi53/credence',
  },
];

export function Projects() {
  return (
    <SectionShell id="projects" title="Projects">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between border border-rule bg-surface/40 p-6 transition-colors hover:border-ink/40"
            >
              <div>
                <h3 className="font-display text-2xl leading-snug tracking-tight text-ink">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-rule px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-rule pt-4 flex items-center gap-3">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-accent px-3 py-2 font-mono text-xs text-accent hover:bg-accent hover:text-paper transition-colors"
                  >
                    <FaArrowUpRightFromSquare aria-hidden="true" className="h-3 w-3" />
                    <span>Live Demo</span>
                  </a>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-rule px-3 py-2 font-mono text-xs text-ink hover:border-ink transition-colors"
                  >
                    <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </SectionShell>
  );
}
