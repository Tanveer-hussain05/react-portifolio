import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative bg-emerald-500/20 pt-24 pb-12 overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">
              Your <span className="text-emerald-400">Name</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-sm leading-relaxed">
              Crafting scalable, high-performance web experiences with a focus on modern design and seamless user interaction.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Projects', 'Experience', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="h-px w-0 bg-emerald-400 mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Connections */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-widest">Connect</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { name: 'GitHub', url: 'https://github.com/yourusername' },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
                { name: 'Twitter', url: '#' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ y: -5 }}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 text-sm font-medium hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-6">
               <a href="mailto:your.email@example.com" className="text-emerald-400/80 hover:text-emerald-400 underline underline-offset-8 decoration-emerald-500/30">
                 your.email@example.com
               </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Your Name. Built with React & Tailwind.
          </p>
          <div className="flex space-x-6">
             <span className="text-gray-600 text-xs uppercase tracking-tighter italic">Designed for Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;