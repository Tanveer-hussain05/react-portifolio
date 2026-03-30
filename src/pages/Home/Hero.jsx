import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';
import aaImage from '../../assets/images/aa.jpg'; // aapki image

const Hero = () => {
  const navigate = useNavigate();

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.txt';
    link.download = 'Your_Name_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: 'easeOut' } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background elements */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-between">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-block">
                <motion.div
                  className="px-4 py-2 glass-card rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-emerald-300 font-semibold text-sm">
                    💻 Full-Stack Developer
                  </span>
                </motion.div>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="block text-white mb-2">Hi, I&#39;m</span>
                <span className="gradient-text text-5xl md:text-7xl">Tanveer Hussain</span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl"
            >
              I build <span className="text-emerald-400 font-semibold">scalable, high-performance web applications</span>. 
              Specialized in <span className="text-emerald-400 font-semibold">React, Node.js & Cloud</span>.
            </motion.p>

            {/* Tech Stack Pills */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              {['React', 'Node.js', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                <motion.div
                  key={tech}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-4 py-2 glass-card rounded-lg text-emerald-300 text-sm font-semibold hover-glow"
                >
                  {tech}
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => navigate('/projects')}
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover-lift w-full sm:w-auto"
                >
                  View My Projects
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={handleResumeDownload}
                  size="lg"
                  className="border-2 border-emerald-500 text-emerald-300 hover:bg-emerald-500/10 font-bold px-8 py-4 rounded-xl transition-all w-full sm:w-auto"
                >
                  Download Resume
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              {[ 
                { number: '50+', label: 'Projects' },
                { number: '2+', label: 'Years' },
                { number: '100%', label: 'Dedicated' }
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.number}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            variants={imageVariants}
            className="hidden lg:flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Outer Glass Box */}
              <div className="glass-card rounded-3xl p-8 h-96 w-96 flex items-center justify-center relative overflow-hidden shadow-xl">
                {/* Circular Image Inside */}
                <img
                  src={aaImage}
                  alt="Developer Illustration"
                  className="w-48 h-48 rounded-full object-cover border-4 border-emerald-500 shadow-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-emerald-400 rounded-full"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;