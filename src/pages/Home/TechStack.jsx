import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { motion } from 'framer-motion';

const TechStack = () => {
  const technologies = [
    {
      category: 'Frontend',
      icon: '⚛️',
      tools: ['React', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Next.js']
    },
    {
      category: 'Backend',
      icon: '🔧',
      tools: ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'Socket.io']
    },
    {
      category: 'Database',
      icon: '💾',
      tools: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Redis']
    },
    {
      category: 'Tools & DevOps',
      icon: '🚀',
      tools: ['Git', 'Docker', 'CI/CD', 'AWS', 'Vercel', 'Netlify']
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden  bg-emerald-500/10">
      
      {/* 🔥 Background Blur Circles */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies I use to build modern and scalable applications
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {technologies.map((tech, index) => (
            <Card
              key={index}
              className="glass-card border border-white/10 hover:scale-105 hover:shadow-emerald-500/20 transition-all duration-300 group"
            >
              <CardContent className="p-6">
                
                <div className="text-4xl mb-4 group-hover:scale-110 transition">
                  {tech.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {tech.category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {tech.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs bg-emerald-500/10 text-emerald-300 rounded-full hover:bg-emerald-500/20 transition"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expertise Section */}
        <div className="glass-card p-8 rounded-2xl border border-white/10 hover:shadow-emerald-500/10 transition">
          <h3 className="text-2xl font-bold text-white mb-10 text-center">
            Expertise Levels
          </h3>

          <div className="grid md:grid-cols-3 gap-10 text-gray-300">

            {/* Expert */}
            <div className="space-y-2">
              <h4 className="text-emerald-400 font-semibold mb-4">Expert</h4>
              {['React', 'JavaScript', 'Node.js', 'Tailwind'].map((item) => (
                <p key={item} className="hover:text-white transition">✓ {item}</p>
              ))}
            </div>

            {/* Pro */}
            <div className="space-y-2">
              <h4 className="text-teal-400 font-semibold mb-4">Proficient</h4>
              {['Next.js', 'Express', 'MongoDB', 'PostgreSQL'].map((item) => (
                <p key={item} className="hover:text-white transition">✓ {item}</p>
              ))}
            </div>

            {/* Learning */}
            <div className="space-y-2">
              <h4 className="text-green-400 font-semibold mb-4">Learning</h4>
              {['GraphQL', 'Docker', 'AWS', 'ML'].map((item) => (
                <p key={item} className="hover:text-white transition">✓ {item}</p>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default TechStack;