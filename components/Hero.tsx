import React from 'react';
import { ArrowRight, Play, Star, Globe, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark-bg">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] pointer-events-none animate-float" />
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-brand-500/30 bg-brand-500/5 text-brand-300 text-xs font-bold uppercase tracking-widest mb-10 animate-[fadeIn_1s_ease-out] hover:bg-brand-500/10 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Available for Q4 Partnerships
          </div>
          
          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-8 tracking-tight text-white">
            Designing the <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-500 text-white to-violet-500">
              Future of Digital
              <div className="absolute -bottom-2 left-0 w-full h-[6px] bg-brand-500/30 blur-lg rounded-full"></div>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Lumina is a strategic design agency partnering with ambitious brands to build ultra-premium web experiences, mobile apps, and AI-driven products.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
            <a 
              href="#ai-consult"
              className="group relative px-8 py-4 w-full sm:w-auto rounded-full bg-white text-black font-bold text-lg overflow-hidden transition-all hover:scale-[1.02] shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200 to-transparent translate-x-[-200%] group-hover:animate-shine" />
              <span className="flex items-center justify-center gap-2">
                Start Project <ArrowRight size={20} />
              </span>
            </a>
            
            <button className="px-8 py-4 w-full sm:w-auto rounded-full glass-panel border border-white/10 text-white font-semibold hover:bg-white/5 transition-all flex items-center justify-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <Play size={12} fill="currentColor" />
              </div>
              Showreel (1:20)
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 pt-10 border-t border-white/5 grid grid-cols-3 gap-8 md:gap-20 text-center">
            <div className="flex flex-col items-center gap-2">
              <h3 className="text-3xl font-display font-bold text-white">50+</h3>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Global Clients</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <h3 className="text-3xl font-display font-bold text-white">12</h3>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Design Awards</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <h3 className="text-3xl font-display font-bold text-white">$100M+</h3>
              <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Client Valuation</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Noise Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
    </section>
  );
};

export default Hero;