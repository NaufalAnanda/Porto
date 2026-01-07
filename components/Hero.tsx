
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import { PROFILE } from '../constants';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.typingRoles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
              Available for Research & Internships
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight mb-6">
              Designing systems for <br />
              <span className="gradient-text">{displayText}<span className="animate-pulse text-indigo-500">|</span></span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              {PROFILE.description}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-6"
          >
            <a 
              href="#projects"
              className="flex items-center gap-2 px-8 py-4 bg-white text-slate-950 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10"
            >
              View Work <ArrowRight className="w-5 h-5" />
            </a>
            
            <div className="flex items-center gap-4 text-slate-400">
              <a href={PROFILE.socials.github} target="_blank" className="p-3 glass-card rounded-full hover:text-white hover:bg-white/5 transition-all"><Github className="w-6 h-6" /></a>
              <a href={PROFILE.socials.linkedin} target="_blank" className="p-3 glass-card rounded-full hover:text-white hover:bg-white/5 transition-all"><Linkedin className="w-6 h-6" /></a>
              <a href={PROFILE.socials.twitter} target="_blank" className="p-3 glass-card rounded-full hover:text-white hover:bg-white/5 transition-all"><Twitter className="w-6 h-6" /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
