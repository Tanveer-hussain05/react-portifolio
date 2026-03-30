import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { motion } from 'framer-motion';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-emerald-500/10"> {/* Dark Base to match TechStack bg */}
      <Navbar />
      
      {/* Main Section - Emerald Theme */}
      <section className="relative py-24 overflow-hidden min-h-screen flex items-center bg-emerald-500/5">
        
        {/* 🔥 Background Blur Circles (Same as TechStack) */}
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 40, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Heading with TechStack Style Gradient */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-white">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Work Together</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Ready to bring your ideas to life? I'm always excited to work on new projects 
              and collaborate with amazing people.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Form Card with Emerald Glow */}
            <div className="animate-slide-up">
              <Card className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl overflow-hidden hover:shadow-emerald-500/10 transition-all duration-500">
                <CardHeader className="pb-6 border-b border-white/5">
                  <h2 className="text-2xl font-bold text-white mb-2">Send me a message</h2>
                  <p className="text-emerald-400/70 text-sm">I'll get back to you within 24 hours</p>
                </CardHeader>
                <CardContent className="pt-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-emerald-300 ml-1">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-emerald-500/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-white transition-all placeholder:text-gray-600"
                          placeholder="Your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-emerald-300 ml-1">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-emerald-500/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-white transition-all placeholder:text-gray-600"
                          placeholder="hello@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-emerald-300 ml-1">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-emerald-500/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-white transition-all placeholder:text-gray-600 resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>
                    {/* Button with TechStack Emerald/Teal Gradient */}
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info - Emerald Accents */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-8 inline-block border-b-2 border-emerald-500 pb-2">Get in touch</h2>
                <div className="space-y-6">
                  
                  {/* Info Box 1 */}
                  <div className="group flex items-start space-x-4 p-5 bg-white/5 hover:bg-emerald-500/10 backdrop-blur-md rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1 text-lg">Email</h4>
                      <p className="text-emerald-300/80">your.email@example.com</p>
                    </div>
                  </div>

                  {/* Info Box 2 */}
                  <div className="group flex items-start space-x-4 p-5 bg-white/5 hover:bg-emerald-500/10 backdrop-blur-md rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1 text-lg">Location</h4>
                      <p className="text-emerald-300/80">Your City, Country</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Social Links - Emerald Hover */}
              <div>
                <h2 className="text-xl font-bold text-white mb-6">Follow the Journey</h2>
                <div className="flex gap-4">
                  {['github', 'linkedin', 'twitter'].map((platform, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-12 h-12 bg-white/5 hover:bg-emerald-500/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/10 hover:border-emerald-500/50 transition-all duration-300 group shadow-lg shadow-emerald-900/10"
                    >
                      <span className="text-emerald-400 group-hover:text-white capitalize text-xs font-bold">{platform[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ContactPage; 