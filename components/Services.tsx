import React from 'react';
import { Monitor, Smartphone, Palette, BrainCircuit, Globe, BarChart, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'Web Experience',
    description: 'Immersive, high-performance websites built with Next.js, React, and WebGL for maximum impact.',
    icon: Monitor,
  },
  {
    id: '2',
    title: 'Mobile Engineering',
    description: 'Native iOS and Android applications that provide seamless, fluid user experiences.',
    icon: Smartphone,
  },
  {
    id: '3',
    title: 'Brand Identity',
    description: 'Strategic visual systems, logo design, and brand guidelines that distinguish you in the market.',
    icon: Palette,
  },
  {
    id: '4',
    title: 'AI Solutions',
    description: 'Custom LLM integration, chatbots, and automation workflows powered by Gemini and OpenAI.',
    icon: BrainCircuit,
  },
  {
    id: '5',
    title: 'Web3 & Blockchain',
    description: 'Secure smart contracts, dApps, and decentralized interfaces for the future internet.',
    icon: Globe,
  },
  {
    id: '6',
    title: 'Product Strategy',
    description: 'Data-driven roadmaps, user research, and market analysis to ensure product-market fit.',
    icon: BarChart,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative bg-dark-bg overflow-hidden">
      {/* Section Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <span className="text-brand-500 font-bold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Full-cycle digital <br/>
              <span className="text-gray-500">capabilities.</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-lg mt-6 md:mt-0">
            We combine design artistry with engineering precision to solve complex business problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="group relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/0 via-brand-500/0 to-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-brand-950/50 border border-brand-500/20 flex items-center justify-center text-brand-400 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-lg shadow-brand-900/20">
                    <service.icon size={32} strokeWidth={1.5} />
                  </div>
                  <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-100 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-base group-hover:text-gray-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;