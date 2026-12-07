export const profile = {
  name: 'Shreyasi Dutta',
  shortMark: 'SD',
  role: '3rd-year B.Tech CSE student & full-stack builder',
  supportingLine:
    'I build reliable web applications with the MERN stack and PostgreSQL, practice DSA in Java, and ship under pressure at hackathons.',
  status: 'Open to internships',
  location: 'Siliguri, West Bengal',
  college: {
    name: 'Siliguri Institute of Technology',
    degree: 'B.Tech in Computer Science & Engineering (3rd Year)',
    location: 'Siliguri, West Bengal, India',
  },
  society: {
    name: "Computer Engineers' Society (CES)",
    role: 'Technical Member',
    url: 'https://www.linkedin.com/company/computer-engineers-society-sit',
  },
  bio: [
    "I'm a third-year Computer Science & Engineering undergraduate at Siliguri Institute of Technology, interested in building practical software and understanding the engineering behind it.",
    "I work primarily with Java, JavaScript, and the MERN stack, with a growing focus on backend development, databases, and problem-solving. I enjoy taking ideas from concept to implementation, whether it's building full-stack applications, exploring new technologies, or solving algorithmic challenges.",
    "Beyond academics, I'm a Technical Member of the Computer Engineers' Society (CES), where I collaborate with peers on technical events, workshops, and community-driven initiatives. I've also participated in hackathons, which have taught me to think creatively, work under constraints, and turn ideas into working solutions.",
    'I believe good engineering comes from curiosity, consistent learning, and the willingness to build, break, and improve things.',
  ],
  availabilityNote: 'Currently open to internship opportunities.',
  currently: [
    { label: 'Learning', value: 'Java DSA, Database Systems & Backend Engineering' },
    { label: 'Building', value: 'OmniDesk — A multi-channel seller management platform' },
    { label: 'Exploring', value: 'System Design, Backend Architecture & Competitive Programming' },
    { label: 'Involved in', value: "Computer Engineers' Society · Hackathons · Tech Community" },
  ],
};

export const socials = {
  email: '[EMAIL]',
  github: '[GITHUB URL]',
  linkedin: '[LINKEDIN URL]',
  resume: '[RESUME URL OR /resume.pdf]',
};

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express'],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'SQL'],
  },
  {
    group: 'Languages / DSA',
    items: ['Java', 'C', 'JavaScript'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'Postman'],
  },
];

export const projects = [
  {
    id: 'proj-1',
    name: '[PROJECT NAME 1]',
    description:
      '[SHORT DESCRIPTION OF WHAT THE PROJECT DOES AND THE KEY FEATURES YOU BUILT.]',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: {
      demo: '[LIVE DEMO URL]',
      github: '[GITHUB REPO URL]',
    },
  },
  {
    id: 'proj-2',
    name: '[PROJECT NAME 2]',
    description:
      '[SHORT DESCRIPTION OF WHAT THE PROJECT DOES AND THE KEY FEATURES YOU BUILT.]',
    stack: ['React', 'PostgreSQL', 'Express', 'Tailwind CSS'],
    links: {
      demo: '[LIVE DEMO URL]',
      github: '[GITHUB REPO URL]',
    },
  },
  {
    id: 'proj-3',
    name: '[PROJECT NAME 3]',
    description:
      '[SHORT DESCRIPTION OF WHAT THE PROJECT DOES AND THE KEY FEATURES YOU BUILT.]',
    stack: ['Java', 'SQL', 'Node.js'],
    links: {
      demo: '[LIVE DEMO URL]',
      github: '[GITHUB REPO URL]',
    },
  },
];

export const achievements = [
  {
    id: 'ach-1',
    year: '2026',
    hackathon: '[HACKATHON NAME 1]',
    organizer: '[ORGANIZER / INSTITUTION]',
    result: '1st Place',
    projectName: '[WINNING PROJECT 1]',
    summary:
      '[WHAT THE PROJECT DID, WHAT PROBLEM IT ADDRESSED, AND WHY IT STOOD OUT TO THE JUDGES.]',
    role: '[YOUR ROLE — e.g. Full-stack & API architecture]',
    teamSize: '[TEAM SIZE — e.g. 3]',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: '',
    imageAlt: '[WINNING PROJECT 1] screenshot',
    links: {
      github: '[GITHUB URL]',
      demo: '[DEMO URL]',
      certificate: '[CERTIFICATE URL]',
    },
  },
  {
    id: 'ach-2',
    year: '2025',
    hackathon: '[HACKATHON NAME 2]',
    organizer: '[ORGANIZER / INSTITUTION]',
    result: 'Runner-up',
    projectName: '[PROJECT NAME 2]',
    summary:
      '[WHAT THE PROJECT DID AND YOUR KEY CONTRIBUTION DURING THE HACKATHON.]',
    role: '[YOUR ROLE — e.g. Backend & PostgreSQL schema]',
    teamSize: '[TEAM SIZE — e.g. 4]',
    stack: ['React', 'Express', 'PostgreSQL'],
    image: '',
    imageAlt: '[PROJECT NAME 2] screenshot',
    links: {
      github: '[GITHUB URL]',
      devpost: '[DEVPOST URL]',
    },
  },
  {
    id: 'ach-3',
    year: '2025',
    hackathon: '[HACKATHON NAME 3]',
    organizer: '[ORGANIZER / INSTITUTION]',
    result: 'Finalist',
    projectName: '[PROJECT NAME 3]',
    summary:
      '[SHORT SUMMARY OF THE BUILD AND WHAT YOU LEARNED OR SHIPPED.]',
    role: '[YOUR ROLE — e.g. Frontend & integration]',
    teamSize: '[TEAM SIZE — e.g. 2]',
    stack: ['Vite', 'Tailwind CSS', 'Node.js'],
    image: '',
    imageAlt: '[PROJECT NAME 3] screenshot',
    links: {
      github: '[GITHUB URL]',
      certificate: '[CERTIFICATE URL]',
    },
  },
];
