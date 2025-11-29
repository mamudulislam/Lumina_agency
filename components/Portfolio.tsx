import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowUpRight, X, Calendar, User, Tag } from 'lucide-react';

const projects: Project[] = [
  {
    id: '1',
    title: 'Nebula Finance',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?q=80&w=2080&auto=format&fit=crop',
    description: 'Next-gen fintech dashboard with real-time data viz.',
    client: 'Nebula Inc.',
    year: '2024',
    tags: ['React', 'D3.js', 'Node.js'],
    challenge: 'Nebula needed to visualize millions of data points in real-time without compromising performance or aesthetics.',
    solution: 'We built a custom WebGL rendering engine on top of a React dashboard, ensuring 60fps performance even with heavy data loads.'
  },
  {
    id: '2',
    title: 'Aero Systems',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop',
    description: 'Complete rebrand for an aerospace startup.',
    client: 'Aero Systems',
    year: '2023',
    tags: ['Identity', 'Print', 'Digital'],
    challenge: 'Aero Systems wanted to shed their legacy image and appeal to the new wave of space tourism consumers.',
    solution: 'A minimalist, future-forward identity system that utilizes negative space to suggest flight and upward momentum.'
  },
  {
    id: '3',
    title: 'Zenith Health',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2070&auto=format&fit=crop',
    description: 'Cross-platform wellness tracking application.',
    client: 'Zenith Global',
    year: '2024',
    tags: ['React Native', 'HealthKit', 'Firebase'],
    challenge: 'Creating a health app that people actually want to use daily, differentiating from thousands of competitors.',
    solution: 'We gamified the wellness journey with a unique UI that adapts its color scheme based on the user\'s stress levels.'
  },
  {
    id: '4',
    title: 'Echo AI',
    category: 'AI',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop',
    description: 'Generative AI interface for audio mastering.',
    client: 'Echo Sound',
    year: '2023',
    tags: ['Python', 'TensorFlow', 'React'],
    challenge: 'Simplifying complex audio engineering parameters into a single, intuitive AI interface.',
    solution: 'A single-knob interface powered by a complex backend model that intelligently adjusts 50+ parameters simultaneously.'
  },
];

const categories = ['All', 'Web', 'Mobile', 'Branding', 'AI'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-brand-500 font-bold tracking-wider uppercase text-sm mb-4 block">Selected Work</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Digital <span className="text-gray-600">Landmarks.</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="group relative rounded-[2rem] overflow-hidden cursor-pointer bg-dark-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-white border border-white/10 mb-3">
                      {project.category}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-xl transition-opacity"
            onClick={() => setSelectedProject(null)}
          />
          
          <div className="relative w-full max-w-5xl h-[85vh] bg-[#111] rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col animate-[scaleIn_0.3s_ease-out]">
            {/* Modal Header Image */}
            <div className="h-[40vh] w-full relative shrink-0">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
              
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-white/10 z-20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12">
              <div className="max-w-3xl mx-auto">
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium">
                    {selectedProject.category}
                  </span>
                  {selectedProject.tags?.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 text-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">
                  {selectedProject.title}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 border-y border-white/10 py-6">
                  <div>
                    <span className="text-gray-500 text-sm block mb-1 flex items-center gap-2"><User size={14}/> Client</span>
                    <span className="text-white font-medium">{selectedProject.client || 'Confidential'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm block mb-1 flex items-center gap-2"><Calendar size={14}/> Year</span>
                    <span className="text-white font-medium">{selectedProject.year || '2024'}</span>
                  </div>
                  <div className="col-span-2">
                     <span className="text-gray-500 text-sm block mb-1 flex items-center gap-2"><Tag size={14}/> Role</span>
                     <span className="text-white font-medium">Design & Development</span>
                  </div>
                </div>

                <div className="space-y-8 text-gray-300 leading-relaxed text-lg">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-3">The Challenge</h3>
                    <p>{selectedProject.challenge || 'To create a digital experience that stands out in a crowded market while delivering exceptional performance and usability.'}</p>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-3">The Solution</h3>
                    <p>{selectedProject.solution || 'We leveraged cutting-edge technologies and a user-centric design approach to build a scalable, beautiful platform.'}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 bg-[#111] flex justify-between items-center shrink-0">
               <span className="text-gray-500 text-sm">Next Project</span>
               <button className="flex items-center gap-2 text-white font-bold hover:text-brand-400 transition-colors">
                 View Live Site <ArrowUpRight size={18} />
               </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;