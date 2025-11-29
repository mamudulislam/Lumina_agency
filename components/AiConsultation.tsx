import React, { useState } from 'react';
import { Sparkles, Send, Loader2, CheckCircle2, Clock, Code2, BrainCircuit, Zap } from 'lucide-react';
import { generateProjectConsultation } from '../services/aiService';
import { AiConsultationResponse } from '../types';

const AiConsultation: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiConsultationResponse | null>(null);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResult(null);
    
    // Simulate slight delay for effect if AI is too fast, but usually API is enough.
    const response = await generateProjectConsultation(input);
    setResult(response);
    setLoading(false);
  };

  return (
    <section id="ai-consult" className="py-32 relative overflow-hidden bg-black">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/10 to-black pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="glass-panel rounded-[3rem] p-8 md:p-12 lg:p-20 border border-white/5 shadow-2xl shadow-brand-900/20 relative overflow-hidden">
          
          {/* Shine Effect */}
          <div className="absolute -top-[200px] -right-[200px] w-[500px] h-[500px] bg-brand-500/20 blur-[150px] pointer-events-none" />

          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Input */}
            <div className="flex-1 lg:max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 text-xs font-bold uppercase tracking-wider mb-8 border border-brand-500/20">
                <Sparkles size={14} className="animate-pulse" />
                Powered by Gemini 2.5
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
                Validate your idea <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-violet-400">in seconds.</span>
              </h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Describe your project vision. Our AI Technical Director will instantly analyze technical feasibility, recommend a stack, and estimate a timeline.
              </p>

              <form onSubmit={handleConsult} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-500 to-violet-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-black rounded-2xl p-1">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="e.g., I want to build a fitness app that uses AI to generate workout plans based on available equipment..."
                      className="w-full h-48 bg-[#0a0a0a] rounded-xl p-6 text-gray-200 placeholder:text-gray-600 focus:outline-none focus:bg-[#0f0f0f] transition-colors resize-none text-lg leading-relaxed"
                    />
                    <div className="absolute bottom-4 right-4">
                        <button 
                          type="submit"
                          disabled={loading || !input}
                          className="px-6 py-3 bg-white text-black hover:bg-gray-200 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-white/10"
                        >
                          {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} fill="currentColor" />}
                          {loading ? 'Analyzing...' : 'Generate Plan'}
                        </button>
                    </div>
                </div>
              </form>
            </div>

            {/* Right Column: Output */}
            <div className="flex-1">
               {result ? (
                 <div className="h-full bg-dark-card/50 backdrop-blur-md rounded-3xl p-8 border border-brand-500/20 animate-[slideUp_0.5s_ease-out] relative">
                   <div className="absolute top-0 right-0 p-4 opacity-20">
                     <BrainCircuit size={100} />
                   </div>
                   
                   <div className="relative z-10">
                     <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/5">
                        <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Analysis Complete</h3>
                            <p className="text-gray-500 text-sm">Generated by Lumina AI</p>
                        </div>
                     </div>
                   
                     <div className="space-y-8">
                       <div>
                         <label className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-3 block">Executive Summary</label>
                         <p className="text-gray-200 leading-relaxed text-lg font-light">{result.brief}</p>
                       </div>
                       
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                           <div>
                             <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block flex items-center gap-2">
                               <Code2 size={14} /> Recommended Stack
                             </label>
                             <div className="flex flex-wrap gap-2">
                               {result.technologies.map((tech, i) => (
                                 <span key={i} className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 hover:bg-white/10 transition-colors">
                                   {tech}
                                 </span>
                               ))}
                             </div>
                           </div>

                           <div>
                             <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block flex items-center gap-2">
                               <Clock size={14} /> Estimated Timeline
                             </label>
                             <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                 <p className="text-white font-display font-bold text-xl">{result.estimatedTime}</p>
                                 <p className="text-gray-500 text-xs mt-1">Based on MVP scope</p>
                             </div>
                           </div>
                       </div>

                       <div className="pt-6 mt-4">
                          <button className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2">
                            Book Discovery Call <Send size={16} />
                          </button>
                          <p className="text-center text-gray-600 text-xs mt-4">Free 30-min strategy session included with consultation.</p>
                       </div>
                     </div>
                   </div>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.02]">
                   <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
                     <BrainCircuit size={40} className="text-gray-600" />
                   </div>
                   <h3 className="text-xl font-bold text-gray-500 mb-2">Ready to Analyze</h3>
                   <p className="text-gray-600 text-center max-w-xs">
                     Submit your project details to receive an instant AI-generated technical roadmap.
                   </p>
                 </div>
               )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AiConsultation;