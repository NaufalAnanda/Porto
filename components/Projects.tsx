
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Work</h2>
            <p className="text-slate-400 max-w-xl">A selection of my recent technical projects, ranging from data visualization to distributed systems.</p>
          </div>
          <a href="#" className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors flex items-center gap-1 group">
            All Projects <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>→</motion.span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`group relative glass-card rounded-3xl overflow-hidden ${
                project.size === 'large' ? 'md:col-span-8' : 
                project.size === 'medium' ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a 
                    href={project.liveLink === '#' ? undefined : project.liveLink}
                    onClick={(e) => project.liveLink === '#' && e.preventDefault()}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-950 rounded-xl text-sm font-bold hover:scale-105 active:scale-95 transition-all"
                  >
                    Demo <ExternalLink className="w-4 h-4" />
                  </a>
                  <a 
                    href={project.repoLink === '#' ? undefined : project.repoLink}
                    onClick={(e) => project.repoLink === '#' && e.preventDefault()}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900/80 text-white rounded-xl text-sm font-bold border border-white/10 hover:bg-slate-800 transition-all"
                  >
                    Code <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
