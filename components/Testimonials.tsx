
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute -left-20 bottom-0 w-96 h-96 bg-green-500/5 blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-4 md:px-10 relative z-10">
        <div className="text-center mb-24">
            <div className="inline-block px-4 py-1 rounded-full glass text-green-500 text-[10px] font-black tracking-[0.3em] uppercase mb-4">Social Proof</div>
          <h2 className="text-5xl md:text-8xl font-black text-white font-heading tracking-tighter uppercase">
            QUEM USA, <span className="text-zinc-800">EVOLUI.</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="glass p-10 rounded-[40px] relative flex flex-col group hover:bg-zinc-900/40 transition-all duration-500">
              <div className="absolute top-10 right-10 text-white/5 transition-transform group-hover:scale-110 duration-700">
                <Quote size={80} />
              </div>
              
              <div className="mb-8">
                <div className="flex space-x-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-green-500 text-green-500" />
                  ))}
                </div>
                
                <p className="text-white text-xl font-medium italic leading-relaxed mb-10 relative z-10">
                  "{t.text}"
                </p>
              </div>
              
              <div className="mt-auto flex items-center space-x-5 pt-8 border-t border-white/5">
                <div className="relative">
                  <div className="absolute -inset-1 bg-green-500 rounded-full blur-sm opacity-50"></div>
                  <img src={t.image} alt={t.name} className="relative w-16 h-16 rounded-full border-2 border-zinc-900 object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-white uppercase tracking-tight text-lg">{t.name}</h4>
                  <p className="text-green-500 text-[10px] font-black uppercase tracking-[0.2em]">Atleta de Alta Performance</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
