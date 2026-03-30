import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { Card, CardContent, CardFooter } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const Projects = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const featuredProjects = projects.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="relative min-h-screen py-24 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-20 right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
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
              🚀 Featured Work
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Projects</span> & Portfolio
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A selection of my best work, showcasing my expertise in full-stack development,
            design thinking, and web performance optimization
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
        >
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={projectVariants}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Card Wrapper */}
              <motion.div className="glass-card rounded-2xl overflow-hidden h-full hover-lift group cursor-pointer flex flex-col">
                
                {/* Image Section */}
                <div className="relative h-72 bg-gradient-to-br from-emerald-600 to-teal-600 overflow-hidden flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: hoveredId === project.id ? 1.2 : 1,
                      opacity: hoveredId === project.id ? 0.9 : 1
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-6xl"
                  >
                    {project.title.includes('E-Commerce') ? '🛒' :
                     project.title.includes('Task') ? '📋' :
                     project.title.includes('Weather') ? '🌤️' : '💼'}
                  </motion.div>

                  {/* Featured Badge */}
                  <motion.div
                    className="absolute top-4 right-4 z-20"
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + (index * 0.1) }}
                  >
                    <div className="px-3 py-1 glass-card rounded-full text-emerald-300 text-sm font-semibold">
                      Featured
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <CardContent className="p-6 flex flex-col flex-grow">
                  <motion.h3
                    className="text-2xl font-bold text-white mb-3"
                    layout
                  >
                    {project.title}
                  </motion.h3>
                  <p className="text-gray-400 leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + (techIndex * 0.05) }}
                        viewport={{ once: true }}
                        className="px-3 py-1 rounded-lg text-sm font-semibold text-emerald-300 glass-card"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 rounded-lg text-sm font-semibold text-gray-400">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </CardContent>

                {/* Footer */}
                <CardFooter className="flex gap-3">
                  <Button className="flex-1 h-11 flex items-center justify-center bg-emerald-500 text-white rounded-lg p-0">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full leading-none">
                      Live Demo
                    </a>
                  </Button>

                  <Button className="flex-1 h-11 flex items-center justify-center border border-emerald-500 text-emerald-300 rounded-lg p-0">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full leading-none">
                      GitHub
                    </a>
                  </Button>
                </CardFooter>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover-lift"
            >
              <Link to="/projects" className="flex items-center justify-center gap-2">
                <span>View All Projects</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;