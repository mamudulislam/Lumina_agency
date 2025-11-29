import React, { useEffect, useRef, useState } from 'react';
import { ProcessStep } from '../types';
import { Search, PenTool, Layout, Code, Bug, Rocket } from 'lucide-react';

const steps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We immerse ourselves in your brand ecosystem, analyzing goals, target audience, and competitors to define a winning strategy.',
    icon: Search
  },
  {
    number: '02',
    title: 'Wireframing',
    description: 'Structural blueprints are created to map out user flows and information architecture before any pixel is polished.',
    icon: Layout
  },
  {
    number: '03',
    title: 'UI Design',
    description: 'We craft high-fidelity visual interfaces that embody your brand identity, using glassmorphism, bold typography, and motion.',
    icon: PenTool
  },
  {
    number: '04',
    title: 'Development',
    description: 'Our engineers build scalable, clean code using React, Next.js, and Tailwind, ensuring blazingly fast performance.',
    icon: Code
  },
  {
    number: '05',
    title: 'Testing',
    description: 'Rigorous QA testing across all devices and browsers. We optimize for speed, accessibility, and SEO.',
    icon: Bug
  },
  {
    number: '06',
    title: 'Launch',
    description: 'Seamless deployment to the cloud. We provide training and ongoing support to ensure your growth continues.',
    icon: Rocket
  }
];

const Process: React.FC = () => {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            if (!isNaN(index)) {
              setVisibleSteps((prev) => {
                if (prev.includes(index)) return prev;
                return [...prev, index];
              });
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="py-32 relative overflow-hidden bg-dark-bg">
      {/* Background Decor */}
      <div className="absolute right-0 top-1/4 w-[800px] h-[800px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-brand-500 font-bold tracking-wider uppercase text-sm mb-4 block">The Workflow</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            From concept to <span className="text-brand-400">reality.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our proven 6-step methodology ensures transparency, velocity, and exceptional quality at every stage.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-brand-500/50 to-transparent hidden md:block" />
          
          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const isVisible = visibleSteps.includes(index);
              return (
                <div 
                  key={index} 
                  data-index={index}
                  ref={(el) => { stepRefs.current[index] = el; }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 transition-all duration-1000 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  } ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  
                  {/* Text Content */}
                  <div className="flex-1 text-left md:text-right">
                    <div className={`md:max-w-md ${index % 2 === 0 ? 'mr-auto md:text-right' : 'ml-auto md:text-left'}`}>
                      <div className={`flex items-center gap-3 mb-4 md:hidden`}>
                        <span className="text-4xl font-display font-bold text-brand-500/20">{step.number}</span>
                        <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                      </div>
                      
                      <h3 className="hidden md:block text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-brand-400 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Node */}
                  <div className="relative flex-shrink-0 z-10">
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full bg-brand-950 border border-brand-500/30 flex items-center justify-center relative group transition-transform duration-700 delay-200 ${isVisible ? 'scale-100' : 'scale-0'}`}>
                      <div className="absolute inset-0 bg-brand-500/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                      {step.icon && <step.icon className="text-brand-400 w-5 h-5 md:w-6 md:h-6" />}
                    </div>
                  </div>

                  {/* Decorative Number / Empty space for balance */}
                  <div className="flex-1 hidden md:block">
                    <div className={`${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                      <span className="text-[6rem] leading-none font-display font-bold text-white/[0.03] select-none">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;