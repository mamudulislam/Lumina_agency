import React from 'react';
import { Twitter, Linkedin, Instagram, Sparkles, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 font-display font-bold text-2xl tracking-tighter text-white mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              Lumina.
            </a>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6 leading-tight">
              Ready to create something <br />
              <span className="text-brand-500">extraordinary?</span>
            </h3>
            <p className="text-gray-500 max-w-sm text-lg mb-8">
              Redefining digital experiences for the world's most ambitious brands.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-500 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-500 hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-500 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Agency</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Selected Work</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
              <li><a href="#ai-consult" className="hover:text-white transition-colors flex items-center gap-2">AI Consultation <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-400">New</span></a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="mailto:hello@lumina.agency" className="hover:text-white transition-colors flex items-center gap-2">hello@lumina.agency <ArrowUpRight size={14}/></a></li>
              <li><span className="text-gray-600">San Francisco, CA</span></li>
              <li className="pt-4">
                 <button className="text-sm font-bold text-white border-b border-brand-500 pb-1 hover:text-brand-400 transition-colors">
                   Schedule a Call
                 </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} Lumina Creative Agency. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;