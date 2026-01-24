import { ArrowRight, Github, Linkedin } from "lucide-react";
import Typewriter from "typewriter-effect";

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full">
        <div className="space-y-8">
          {/* Name and Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl tracking-tight text-white">
              Shreyasi Dutta
            </h1>

            <p className="text-xl md:text-2xl text-emerald-400">
              <Typewriter
                options={{
                  strings: [
                    "Frontend Developer",
                    "React & Tailwind CSS",
                    "Web Development Enthusiast",
                  ],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 40,
                  delay: 60,
                }}
              />
            </p>
          </div>

          {/* Intro */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed">
            Computer Science Engineering student passionate about building
            clean, responsive web interfaces and interactive user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg 
                       transition-all duration-300 flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 border border-gray-700 hover:border-emerald-500 text-white 
                       rounded-lg transition-all duration-300"
            >
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-gray-700 hover:border-emerald-500 rounded-lg 
                       transition-all duration-300 group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-gray-400 group-hover:text-emerald-400 transition-colors" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-gray-700 hover:border-emerald-500 rounded-lg 
                       transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-emerald-400 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
