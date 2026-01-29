
import React from 'react';
import { Package, ShieldCheck, Target, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-zinc-950 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-green-500/10 blur-[100px] md:blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
          <div className="lg:w-1/2 relative group w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative z-10 rounded-3xl md:rounded-[40px] overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://i.ibb.co/wF7DRr99/Whats-App-Image-2026-01-26-at-16-04-57.jpg" 
                alt="Suplementação Max team" 
                referrerPolicy="no-referrer"
                className="w-full h-auto transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-500/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -top-6 -right-6 p-4 md:p-6 glass rounded-2xl z-20 shadow-xl animate-bounce">
                <Zap size={24} className="text-green-500 fill-green-500 md:w-8 md:h-8" />
            </div>
          </div>
          
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-block px-4 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-500 text-[10px] md:text-xs font-black tracking-widest uppercase mb-6">
              Nossa Identidade
            </div>
            <h2 className="text-3xl md:text-6xl font-black text-white font-heading mb-6 md:mb-8 leading-tight tracking-tighter uppercase">
              SELEÇÃO TÉCNICA <br className="hidden md:block" />
              PARA <span className="text-green-500">RESULTADOS.</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8 md:mb-10 font-medium">
              A Max team nasceu para ser uma curadoria profissional. Cada pote passou por uma análise rigorosa de pureza e eficácia antes de chegar até você.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl hover:border-green-500/50 transition-colors">
                <div className="text-green-500 mb-4"><Package size={28} /></div>
                <h4 className="font-black text-lg md:text-xl text-white mb-2 uppercase tracking-tight">Pureza Verificada</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">Somente marcas com laudos de pureza aprovados internacionalmente.</p>
              </div>
              <div className="p-6 md:p-8 glass rounded-2xl md:rounded-3xl hover:border-green-500/50 transition-colors">
                <div className="text-green-500 mb-4"><Target size={28} /></div>
                <h4 className="font-black text-lg md:text-xl text-white mb-2 uppercase tracking-tight">Foco em Biotipo</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">Indicações personalizadas que respeitam sua individualidade biológica.</p>
              </div>
            </div>

            <div className="mt-10 flex items-center p-5 md:p-6 glass rounded-2xl border-l-4 border-l-green-500">
              <ShieldCheck size={32} className="text-green-500 mr-4 md:mr-6 flex-shrink-0" />
              <p className="text-white font-bold text-base md:text-lg leading-tight uppercase tracking-tight">
                COMPROMISSO ABSOLUTO COM A ORIGINALIDADE E RESULTADO.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
