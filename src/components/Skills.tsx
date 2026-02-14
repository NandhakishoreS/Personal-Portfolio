import {
  Code2,
  FileCode,
  Braces,
  Palette,
  Atom,
  Server,
  Brain,
  GitBranch,
  Github,
  Database,
  Flame,
  Layout,
  Beaker,
  BookOpen,
  Box,
  Network,
  Sparkles,
  LucideIcon,
} from 'lucide-react';

interface Skill {
  name: string;
  icon: LucideIcon;
  color: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming',
      skills: [
        { name: 'Python', icon: Code2, color: '#3776AB' },
        { name: 'JavaScript', icon: FileCode, color: '#F7DF1E' },
      ],
    },
    {
      title: 'AI / ML',
      skills: [
        { name: 'TensorFlow', icon: Brain, color: '#FF6F00' },
        { name: 'Keras', icon: Brain, color: '#D00000' },
        { name: 'Scikit-learn', icon: Brain, color: '#F7931E' },
        { name: 'OpenCV', icon: Brain, color: '#5C3EE8' },
        { name: 'Pandas', icon: Database, color: '#150458' },
        { name: 'NumPy', icon: Box, color: '#013243' },
      ],
    },
    {
      title: 'Web & Backend',
      skills: [
        { name: 'HTML', icon: Braces, color: '#E34F26' },
        { name: 'CSS', icon: Palette, color: '#1572B6' },
        { name: 'Flask', icon: Beaker, color: '#000000' },
        { name: 'Node.js', icon: Server, color: '#339933' },
        { name: 'React', icon: Atom, color: '#61DAFB' },
        { name: 'Bootstrap', icon: Layout, color: '#7952B3' },
        { name: 'MongoDB', icon: Database, color: '#47A248' },
        { name: 'MySQL', icon: Database, color: '#4479A1' },
        { name: 'SQLite', icon: Database, color: '#003B57' },
        { name: 'Firebase', icon: Flame, color: '#FFCA28' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: GitBranch, color: '#F05032' },
        { name: 'GitHub', icon: Github, color: '#181717' },
        { name: 'VS Code', icon: Code2, color: '#007ACC' },
        { name: 'Jupyter', icon: BookOpen, color: '#F37626' },
      ],
    },
    {
      title: 'Core Concepts',
      skills: [
        { name: 'DSA', icon: Network, color: '#8B5CF6' },
        { name: 'OOPS', icon: Box, color: '#EC4899' },
        { name: 'DBMS', icon: Database, color: '#3B82F6' },
        { name: 'API Integration', icon: Network, color: '#10B981' },
        { name: 'Prompt Engineering', icon: Sparkles, color: '#F59E0B' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-black/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-purple-500/50 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-6 text-purple-400">{category.title}</h3>
              <div className="grid grid-cols-3 gap-4">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex flex-col items-center gap-2 group cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-purple-500/30">
                      <skill.icon size={28} color={skill.color} strokeWidth={1.5} />
                    </div>
                    <span className="text-xs text-gray-300 text-center font-medium group-hover:text-white transition-colors duration-200">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
