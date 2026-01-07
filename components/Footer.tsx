
import React from 'react';
import { Mail, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { PROFILE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-24 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Let's create something <span className="gradient-text">impactful.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              I'm always open to new opportunities, collaborations, or just talking about informatics trends.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${PROFILE.socials.email}`} className="flex items-center gap-4 group">
                <div className="p-4 bg-indigo-600/10 rounded-2xl group-hover:bg-indigo-600 transition-colors">
                  <Mail className="text-indigo-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Email me at</p>
                  <p className="text-white font-bold">{PROFILE.socials.email}</p>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-4 mt-12">
              <a href={PROFILE.socials.github} className="p-3 glass-card rounded-2xl hover:text-white transition-colors"><Github /></a>
              <a href={PROFILE.socials.linkedin} className="p-3 glass-card rounded-2xl hover:text-white transition-colors"><Linkedin /></a>
              <a href={PROFILE.socials.twitter} className="p-3 glass-card rounded-2xl hover:text-white transition-colors"><Twitter /></a>
            </div>
          </div>

          <div className="glass-card p-8 rounded-[2rem] border-white/10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400 ml-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400 ml-1">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-700" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400 ml-1">Message</label>
                <textarea rows={4} placeholder="Hey, I'd love to talk about your informatics background..." className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-700"></textarea>
              </div>
              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-600/20">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
