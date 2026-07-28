export default function Skills() {
  const skills = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },

  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },

  { name: "Java", category: "Programming" },
  { name: "C", category: "Programming" },

  { name: "Git & GitHub", category: "Tools" },
];

  return (
    <section id="skills" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-12">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 
                         hover:border-emerald-500 hover:bg-gray-900/70 
                         transition-all duration-300 group cursor-default"
            >
              <div className="space-y-2">
                <h3 className="text-white group-hover:text-emerald-400 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-sm text-gray-500">{skill.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
