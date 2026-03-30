import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Full-Stack Developer',
      company: 'Tech Company',
      description: 'Leading development of scalable web applications with focus on performance and UX'
    },
    {
      year: '2022 - 2023',
      title: 'Full-Stack Developer',
      company: 'Digital Agency',
      description: 'Built responsive web applications using modern tech stack'
    },
    {
      year: '2021 - 2022',
      title: 'Junior Developer',
      company: 'Startup',
      description: 'Started journey in web development, learned fundamental concepts'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="relative min-h-screen py-24 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="px-4 py-2 glass-card rounded-full text-emerald-300 font-semibold text-sm inline-block">
                👋 About Me
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Passionate about <span className="gradient-text">creating</span> digital <span className="gradient-text">experiences</span>
              </h2>
            </motion.div>

            {/* Description */}
            <div className="space-y-6">
              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-400 leading-relaxed"
              >
                I&#39;m a full-stack developer with <span className="text-emerald-300 font-semibold">2+ years of experience</span> crafting 
                digital solutions that blend <span className="text-emerald-300 font-semibold">beautiful design</span> with 
                <span className="text-emerald-300 font-semibold"> powerful functionality</span>.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-400 leading-relaxed"
              >
                My journey in tech started with curiosity. Today, I specialize in modern web technologies, from 
                <span className="text-emerald-300 font-semibold"> responsive interfaces</span> to 
                <span className="text-emerald-300 font-semibold"> scalable architectures</span>.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-lg text-gray-400 leading-relaxed"
              >
                When I&#39;m not building things, I&#39;m learning new technologies, contributing to open-source, or mentoring developers.
              </motion.p>
            </div>

            {/* Highlights */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: '🎯', label: 'Problem Solver' },
                { icon: '🚀', label: 'Fast Learner' },
                { icon: '🎨', label: 'Creative Thinker' },
                { icon: '💡', label: 'Innovator' }
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-4 rounded-xl text-center"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-sm font-semibold text-emerald-300">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-emerald-500 rounded-full" />

              {/* Timeline items */}
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative pl-20"
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute left-0 top-2 w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-lg cursor-pointer"
                    whileHover={{ scale: 1.2 }}
                  >
                    <span className="text-white text-sm font-bold">✓</span>
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 rounded-xl hover-glow"
                  >
                    <div className="text-emerald-300 font-semibold text-sm mb-1">
                      {exp.year}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-gray-400 mb-2">{exp.company}</p>
                    <p className="text-gray-500 text-sm">{exp.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Stats at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10"
            >
              {[
                { number: '50+', label: 'Projects' },
                { number: '2+', label: 'Years' },
                { number: '100%', label: 'Dedication' }
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold gradient-text mb-1">{stat.number}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;