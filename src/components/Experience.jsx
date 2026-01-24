import { Code2, BookOpen, Rocket } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      icon: Code2,
      title: "DSA Practice",
      description:
        "Regularly solving Data Structures and Algorithms problems to strengthen problem-solving skills and prepare for technical interviews.",
    },
    {
      icon: BookOpen,
      title: "Frontend Learning Journey",
      description:
        "Self-learning modern web technologies through online courses, documentation, and hands-on practice with real-world projects.",
    },
    {
      icon: Rocket,
      title: "Personal Projects",
      description:
        "Building diverse frontend projects to apply learned concepts, experiment with new technologies, and create a portfolio of work.",
    },
  ];

  return (
    <section id="experience" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-12">Learning & Growth</h2>

        <div className="space-y-6">
          {experiences.map((exp) => {
            const Icon = exp.icon;
            return (
              <div
                key={exp.title}
                className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8 
                         hover:border-emerald-500 transition-all duration-300 group"
              >
                <div className="flex gap-6">
                  <div className="shrink-0">
                    <div
                      className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 
                                  rounded-lg flex items-center justify-center 
                                  group-hover:bg-emerald-500/20 transition-colors"
                    >
                      <Icon className="w-6 h-6 text-emerald-400" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl text-white group-hover:text-emerald-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
