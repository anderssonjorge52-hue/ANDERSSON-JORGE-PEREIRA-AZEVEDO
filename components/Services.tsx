
import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-green-500/5 blur-[100px] rounded-full"></div>
      
      <div className="container mx-auto px-4 md:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-green-500 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Nossa Expertise</span>
          <h2 className="text-5xl md:text-7xl font-black text-white font-heading mb-6 tracking-tighter uppercase leading-none">
            POTENCIALIZE SUA <span className="text-zinc-800">EVOLUÇÃO</span>
          </h2>
          <p className="text-zinc-400 text-xl font-medium">
            Nossos serviços são desenhados para remover as barreiras entre você e sua melhor versão.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {SERVICES.map((service) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <div 
                key={service.id}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/30 to-transparent rounded-[32px] opacity-0 group-hover:opacity-100 transition duration-500 blur"></div>
                
                <div className="relative glass p-10 rounded-[32px] border border-white/5 transition-all duration-500 group-hover:-translate-y-4 group-hover:bg-zinc-900/40">
                  <div className="bg-zinc-900 w-20 h-20 rounded-[24px] flex items-center justify-center text-green-500 mb-8 group-hover:bg-green-500 group-hover:text-zinc-950 transition-all duration-500 shadow-xl">
                    <IconComponent size={36} />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tight leading-none group-hover:text-green-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 text-lg leading-relaxed mb-8 font-medium">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center space-x-2 text-green-500 font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                    <span>Saiba mais</span>
                    <Icons.ArrowRight size={14} />
                  </div>

                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-0 bg-green-500 rounded-full group-hover:w-[40%] transition-all duration-700"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
