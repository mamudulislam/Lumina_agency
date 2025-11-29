import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'AI Consult', href: '#ai-consult' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div 
          className={`rounded-full px-6 py-4 flex justify-between items-center transition-all duration-300 ${
            scrolled 
              ? 'glass-panel bg-black/80 backdrop-blur-xl border-white/10 shadow-lg' 
              : 'bg-transparent border-transparent'
          }`}
        >
          
          <a href="#" className="flex items-center gap-2 font-display font-bold text-2xl tracking-tighter text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <Sparkles size={16} className="text-white" />
            </div>
            Lumina.
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-200 transition-colors shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]"
            >
              Start Project
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-24 left-6 right-6 glass-panel bg-[#111] border border-white/10 rounded-3xl p-8 flex flex-col gap-6 md:hidden animate-[scaleIn_0.2s_ease-out] shadow-2xl origin-top">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xl font-bold text-gray-200 hover:text-brand-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="h-[1px] bg-white/10 my-2"></div>
            <a 
              href="#contact" 
              className="w-full py-4 rounded-xl bg-white text-black font-bold text-center hover:bg-gray-200 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Start Project
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;