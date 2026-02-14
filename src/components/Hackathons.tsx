import { Trophy } from 'lucide-react';

export default function Hackathons() {
  const hackathons = [
    {
      name: 'Smart India Hackathon (SIH 2025)',
      role: 'Backend Developer',
      tech: 'Spring Boot',
    },
    {
      name: 'TruthTell Hackathon',
      year: '2024',
    },
    {
      name: 'Unstop Technical Events',
      description: 'Multiple technical challenges',
    },
  ];

  return (
    <section id="hackathons" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Hackathons & Competitions
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {hackathons.map((hackathon, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <Trophy size={20} className="text-purple-400" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{hackathon.name}</h3>
              {hackathon.role && (
                <p className="text-purple-400 text-sm mb-1">{hackathon.role}</p>
              )}
              {hackathon.tech && (
                <p className="text-gray-400 text-sm">{hackathon.tech}</p>
              )}
              {hackathon.year && (
                <p className="text-gray-400 text-sm">{hackathon.year}</p>
              )}
              {hackathon.description && (
                <p className="text-gray-400 text-sm">{hackathon.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
