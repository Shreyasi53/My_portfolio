export default function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-12">About Me</h2>
        
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 md:p-12 
                      hover:border-gray-700 transition-all duration-300">
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I'm a Computer Science Engineering student with a strong passion for frontend 
            development. My journey in web development has been driven by the excitement of 
            transforming ideas into beautiful, functional interfaces.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Currently, I'm focused on mastering React, Tailwind CSS, and JavaScript while 
            building my foundation in Data Structures and Algorithms. I believe in learning 
            by doing, which is why I'm constantly working on personal projects that challenge 
            me to grow as a developer.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            My goal is to create web experiences that are not only visually appealing but 
            also intuitive and accessible. I'm actively seeking internship opportunities 
            where I can contribute to real-world projects and continue developing my skills 
            in a professional environment.
          </p>
        </div>
      </div>
    </section>
  );
}
