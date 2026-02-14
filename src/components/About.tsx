export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            Highly driven Computer Science Engineering student focused on backend systems, scalable architecture,
            and AI-powered applications. Passionate about clean code, system design, and solving real-world problems
            using modern technologies. I thrive on building solutions that make a tangible impact, combining technical
            expertise with creative problem-solving to deliver robust, efficient systems.
          </p>
        </div>
      </div>
    </section>
  );
}
