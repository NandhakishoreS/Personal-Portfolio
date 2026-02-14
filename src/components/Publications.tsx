import { BookOpen } from 'lucide-react';

export default function Publications() {
  const publications = [
    {
      title: 'Hyperspectral Anomaly Detection',
      journal: 'IJRPR',
      details: 'Vol 6, Issue 10',
    },
    {
      title: 'Stock Market Prediction using LSTM',
      journal: 'JOIREM',
      details: 'Vol 10, Issue 12',
    },
  ];

  return (
    <section id="publications" className="py-32 px-6 bg-black/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Publications
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {publications.map((pub, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <BookOpen size={24} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{pub.title}</h3>
                  <p className="text-purple-400 font-medium mb-1">{pub.journal}</p>
                  <p className="text-gray-400 text-sm">{pub.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
