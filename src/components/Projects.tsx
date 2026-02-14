import { Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Hyperspectral Anomaly Detection Web App',
      description:
        'Built ML web app using K-Means and RX algorithms. Processed 200+ spectral bands and improved detection accuracy by 20%.',
      technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Streamlit'],
      githubUrl: 'https://github.com/NandhakishoreS/Hyperspectral-Anomaly-Detection',
    },
    {
      title: 'Stock Market Prediction (ML Forecasting)',
      description:
        'Built LSTM & regression models with feature engineering including lag variables and rolling averages. Improved directional accuracy by 16% and visualized predicted vs actual performance.',
      technologies: ['Python', 'JavaScript', 'LSTM', 'Machine Learning'],
      githubUrl: 'https://github.com/NandhakishoreS/Stock-Market-Prediction',
    },
    {
      title: 'Craftora – Multi-Vendor E-Commerce Platform',
      description:
        'Comprehensive platform with role-based authentication, structured order lifecycle, indexed queries & Redis caching, and Dockerized deployment.',
      technologies: ['JavaScript', 'REST APIs', 'Redis', 'Docker'],
      githubUrl: 'https://github.com/NandhakishoreS/Craftora-E_commerce-for-hand-crafted-products',
    },
    {
      title: 'E-Waste Management System',
      description:
        'Waste lifecycle tracking system with real-time collection mapping and route optimization using Google Maps API.',
      technologies: ['React', 'Node.js', 'Firebase', 'Google Maps API'],
      githubUrl: null, // No GitHub repo yet
    },
    {
      title: 'Marketing Employee Attendance System',
      description:
        'Desktop GUI system with persistent database tracking for employee attendance management.',
      technologies: ['Python', 'Tkinter', 'SQLite'],
      githubUrl: 'https://github.com/NandhakishoreS/Employee-Attendance-and-Work-Time-Tracker',
    },
    {
      title: 'Expense Tracker',
      description:
        'Interactive expense management application with categorization and spending analytics.',
      technologies: ['React', 'JavaScript'],
      githubUrl: null, // No GitHub repo yet
    },
    {
      title: 'Movie Recommendation System',
      description:
        'Streamlit-based intelligent movie recommendation web application that suggests similar movies based on user search using similarity algorithms. Provides instant recommendations with an interactive and clean UI experience.',
      technologies: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'Machine Learning'],
      githubUrl: 'https://github.com/NandhakishoreS/Movie-Recommendation-System',
    },
    {
      title: 'Personal Portfolio',
      description:
        'Modern developer portfolio built with a responsive UI to showcase projects, skills, and achievements. Designed with smooth animations, reusable components, and optimized layout for a professional online presence.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'Framer Motion'],
      githubUrl: null, // Placeholder
    },
  ];

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors duration-200">
                  {project.title}
                </h3>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-purple-400 transition-colors duration-200"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={20} />
                  </a>
                ) : (
                  <Github
                    size={20}
                    className="text-gray-500 opacity-50"
                  />
                )}
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-lg text-xs border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
