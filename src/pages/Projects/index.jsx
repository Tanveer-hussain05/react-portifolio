import React, { useState } from 'react';
import { projects } from '../../data/projects';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Card, CardContent, CardFooter } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const ProjectsPage = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="bg-emerald-500/10 min-h-screen">
      <Navbar />

      <section className="py-24 relative overflow-hidden min-h-screen">
        {/* Background Elements */}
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
          
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Projects</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              A collection of projects I've worked on, showcasing my skills in different technologies and domains.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="h-full"
              >
                <Card
                  className="glass-card bg-white/5 border border-white/10 shadow-2xl hover:border-emerald-500/40 transition-all duration-500 group flex flex-col h-[520px] rounded-3xl overflow-hidden"
                >
                  {/* Top Section - Original Text Style */}
                  <div className="h-48 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 flex items-center justify-center relative overflow-hidden border-b border-white/5 shrink-0">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                    <motion.span 
                      animate={{ scale: hoveredId === project.id ? 1.05 : 1 }}
                      className="text-white text-lg font-bold text-center px-6 relative z-10"
                    >
                      {project.title}
                    </motion.span>
                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-emerald-500 text-black text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-lg">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content Section - Balanced Height */}
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>

                    {/* Tech Stack - Positioned above footer */}
                    <div className="flex flex-wrap gap-2 mt-auto pb-4">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-300 rounded-lg border border-emerald-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  {/* 🔥 Footer Buttons - Centered and Spaced */}
                  <CardFooter className="px-6 py-6 border-t border-white/5 bg-white/[0.02] flex gap-3 items-center justify-center">
                    <Button
                      variant="outline"
                      className="flex-1 h-10 bg-emerald-500 hover:bg-emerald-400 text-[#030712] font-bold rounded-xl transition-all p-0 overflow-hidden text-xs uppercase tracking-wider"
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-full flex items-center justify-center"
                      >
                        Live Demo
                      </a>
                    </Button>

                    <Button
                      variant="outline"
                      className="flex-1 h-10 bg-transparent border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 font-bold rounded-xl transition-all p-0 overflow-hidden text-xs uppercase tracking-wider"
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-full flex items-center justify-center"
                      >
                        GitHub
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;