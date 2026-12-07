import {
  SiC,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import {
  FaCode,
  FaDatabase,
  FaJava,
  FaLayerGroup,
  FaServer,
  FaTerminal,
  FaWrench,
} from 'react-icons/fa6';
import { SectionShell } from '../components/SectionShell';
import { Reveal } from '../components/Reveal';

const SKILL_COLUMNS = [
  {
    title: 'Frontend',
    icon: FaLayerGroup,
    items: [
      { name: 'React', icon: SiReact },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Vite', icon: SiVite },
    ],
  },
  {
    title: 'Backend & Databases',
    icon: FaServer,
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'SQL', icon: FaDatabase },
    ],
  },
  {
    title: 'Languages',
    icon: FaTerminal,
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'C', icon: SiC },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    title: 'Developer Tools',
    icon: FaWrench,
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Postman', icon: SiPostman },
    ],
  },
];

export function Skills() {
  return (
    <SectionShell id="skills" title="Skills">
      <Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_COLUMNS.map((column) => {
            const HeaderIcon = column.icon || FaCode;
            return (
              <div
                key={column.title}
                className="border border-rule bg-surface/35 p-5 flex flex-col"
              >
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-rule">
                  <HeaderIcon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink font-medium">
                    {column.title}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {column.items.map((item) => {
                    const ItemIcon = item.icon || FaCode;
                    return (
                      <li
                        key={item.name}
                        className="flex items-center gap-3 border border-rule bg-paper/70 px-3 py-2.5 text-sm text-ink hover:border-accent/70 transition-colors group"
                      >
                        <ItemIcon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-muted group-hover:text-accent transition-colors"
                        />
                        <span>{item.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </SectionShell>
  );
}
