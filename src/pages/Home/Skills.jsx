import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = {
    'Frontend': [
      { name: 'React', level: 5 },
      { name: 'TypeScript', level: 5 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'HTML/CSS', level: 5 },
      { name: 'JavaScript', level: 5 },
      { name: 'Framer Motion', level: 4 }
    ],
    'Backend': [
      { name: 'Node.js', level: 5 },
      { name: 'Express.js', level: 4 },
      { name: 'MongoDB', level: 4 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'REST APIs', level: 5 },
      { name: 'GraphQL', level: 3 }
    ],
    'Tools & DevOps': [
      { name: 'Git', level: 5 },
      { name: 'Docker', level: 4 },
      { name: 'GitHub Actions', level: 3 },
      { name: 'AWS', level: 4 },
      { name: 'Vercel', level: 5 },
      { name: 'Linux', level: 4 }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const skillItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const getLevelColor = () => {
    return 'bg-emerald-500';
  };

  const getLevelLabel = (level) => {
    const labels = {
      5: 'Expert',
      4: 'Proficient',
      3: 'Intermediate',
      2: 'Learning',
      1: 'Beginner'
    };
    return labels[level] || 'Intermediate';
  };

  return (
    <section className="relative min-h-screen py-24 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 glass-card rounded-full text-emerald-300 font-semibold text-sm">
              💡 My Expertise
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build scalable applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {Object.entries(skillCategories).map(([category, categorySkills]) => (
            <motion.div
              key={category}
              variants={categoryVariants}
              className="group"
            >
              <div className="glass-card rounded-2xl p-8 h-full hover-lift relative">
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  whileHover={{ opacity: 0.2 }}
                />

                <div className="relative z-10">
                  {/* Category header */}
                  <div className="mb-8">
                    <motion.div
                      className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-2xl">
                        {category === 'Frontend' ? '🎨' : category === 'Backend' ? '⚙️' : '🛠️'}
                      </span>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white">{category}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {categorySkills.length} technologies
                    </p>
                  </div>

                  {/* Skills list */}
                  <div className="space-y-3">
                    {categorySkills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        variants={skillItemVariants}
                        custom={skillIndex}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + (skillIndex * 0.05) }}
                        className="group/skill"
                      >
                        <div className="flex items-center justify-between p-4 glass-card rounded-xl hover:bg-white/15 transition-all duration-300">
                          <div className="flex items-center gap-3">
                            <span className="text-white font-semibold">{skill.name}</span>
                          </div>
                          <div className="flex gap-1">
                            {[...Array(6)].map((_, i) => (
                              <motion.div
                                key={i}
                                className={`w-2 h-2 rounded-full transition-all ${getLevelColor(skill.level)}`}
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{
                                  duration: 0.6,
                                  repeat: Infinity,
                                  delay: i * 0.1
                                }}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 px-1 mt-1 text-right">
                          {getLevelLabel(skill.level)}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '50+', label: 'Projects Built', icon: '📦' },
            { number: '2+', label: 'Years Experience', icon: '📅' },
            { number: '20+', label: 'Tech Stack', icon: '🔧' },
            { number: '100%', label: 'Dedication', icon: '⭐' }
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card rounded-xl p-6 text-center hover-glow"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold gradient-text mb-1">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;