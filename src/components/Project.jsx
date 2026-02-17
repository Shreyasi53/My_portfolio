import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Spotify-inspired Music Player",
      description:
        "A modern music player interface with local audio playback functionality, featuring playlist management and custom controls.",
      techStack: ["React", "Tailwind CSS", "JavaScript"],
      liveDemo: "https://tuneflow-react.netlify.app",
      github: "https://github.com/Shreyasi53/spotify_react_clone",
    },
    {
      title: "Explore NB – Travel Guide for North Bengal",
      description:
        "Explore NB is an AI-powered travel guide built in 24 hours during our college hackathon Hack-A-Verse. The platform helps travelers discover places, routes, food spots, and cultural highlights across North Bengal using a clean and interactive UI.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveDemo: "https://explorenb.netlify.app/",
      github: "https://github.com/sbera01/SIT-Hackathon-2025",
    },
    {
      title: "Attendify – QR Based Attendance System",
      description:
        "A smart attendance management system where teachers generate QR-based sessions and students mark attendance by scanning QR. Includes GPS validation, anti-cheating tab detection, real-time session control, and Excel export for attendance reports.",
      techStack: ["React", "Tailwind CSS", "Firebase", "React Native WebView"],
      liveDemo: "https://attendance-systemmm.netlify.app/",
      github: "https://github.com/Shreyasi53/AttendanceSystem",
    },
    {
      title: "TextUtils – Text Processing Utility",
      description:
        "A text utility tool that lets users count words, count characters, remove extra spaces, convert text cases, and copy formatted text instantly.",
      techStack: ["React", "Tailwind CSS", "JavaScript"],
      liveDemo: "https://textutils-shreyasi.netlify.app",
      github: "https://github.com/Shreyasi53/textutils-react",
    },
  ];

  return (
    <section id="projects" className="px-6 py-20 bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 
                         hover:border-emerald-500 transition-all duration-300 
                         flex flex-col h-full group"
            >
              {/* Project Info */}
              <div className="flex-1 space-y-4">
                <h3 className="text-xl text-white group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-800/80 border border-gray-700 
                                 rounded-full text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-800">
                <a
                  href={project.liveDemo}
                  className="flex-1 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 
                             hover:bg-emerald-500/20 text-emerald-400 rounded-lg 
                             transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={project.github}
                  className="flex-1 px-4 py-2 border border-gray-700 hover:border-emerald-500 
                             text-gray-300 hover:text-emerald-400 rounded-lg 
                             transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
