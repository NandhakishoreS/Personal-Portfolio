import { GraduationCap } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'B.E Computer Science and Engineering',
      institution: 'Sri Shakthi Institute of Engineering and Technology',
      grade: 'CGPA: 7.6*',
    },
    {
      degree: 'Higher Secondary',
      institution: 'Secondary Education',
      grade: '73.5%',
    },
    {
      degree: 'Secondary School',
      institution: 'School Education',
      grade: '100%',
    },
  ];

  return (
    <section id="education" className="py-32 px-6 bg-black/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 flex items-start gap-4"
            >
              <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
                <GraduationCap size={24} className="text-purple-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-1">{edu.degree}</h3>
                <p className="text-gray-400 mb-2">{edu.institution}</p>
                <p className="text-purple-400 font-medium">{edu.grade}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
