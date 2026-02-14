import { Award } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'AI Engineering Masterclass',
      issuer: 'Udemy',
    },
    {
      title: 'Career Essentials in Generative AI',
      issuer: 'Microsoft x LinkedIn',
    },
    {
      title: 'Prompt Engineering',
      issuer: 'LinkedIn Learning',
    },
    {
      title: 'Data Structures & Algorithm',
      issuer: 'GeeksforGeeks',
    },
    {
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte x Forage',
    },
  ];

  return (
    <section id="certifications" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Certifications
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <Award size={20} className="text-purple-400" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{cert.title}</h3>
              <p className="text-gray-400 text-sm">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
