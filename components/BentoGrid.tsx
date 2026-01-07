
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, STATS } from '../constants';
import { Award } from 'lucide-react';

const BentoGrid: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Competencies</h2>
          <div className="h-1 w-20 bg-indigo-600 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4">
          {/* Main Skill Block */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 md:row-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl group-hover:bg-indigo-600/30 transition-all duration-700" />
            <h3 className="text-2xl font-bold text-white mb-6">Development Stack</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SKILLS.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl bg-slate-900/50 ${skill.color}`}>
                    {skill.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{skill.name}</p>
                    <p className="text-slate-500 text-xs">{skill.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Individual Stats Blocks */}
          {STATS.map((stat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div className="bg-slate-900/50 w-fit p-2 rounded-xl text-indigo-400">
                {stat.icon}
              </div>
              <div>
                <h4 className="text-3xl font-black text-white">{stat.value}</h4>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}

          {/* Education / Ambassador Block */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 glass-card rounded-3xl p-8 flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
               <Award className="text-white w-8 h-8" />
            </div>
            <div>
               <h4 className="text-xl font-bold text-white mb-1">Google Student Ambassador</h4>
               <p className="text-slate-400 text-sm">Aktif berkontribusi dalam komunitas teknologi dan menjembatani inovasi Google ke lingkungan kampus.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
