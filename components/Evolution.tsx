
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trophy, Calendar, Target, ShieldCheck, Loader2 } from 'lucide-react';
import { EVOLUTION_CASES } from '../constants';

const Evolution: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToItem = (index: number) => {
    if (index < 0 || index >= EVOLUTION_CASES.length) return;
    setActiveIndex(index);
    const element = itemRefs.current[index];
    if (element && scrollRef.current) {
      const container = scrollRef.current;
      const scrollLeft = element.offsetLeft - (container.offsetWidth / 2) + (element.offsetWidth / 2);
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToItem(0);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const nextCase = () => {
    const nextIndex = (activeIndex + 1) % EVOLUTION_CASES.length;
    scrollToItem(nextIndex);
  };

  const prevCase = () => {
    const prevIndex = (activeIndex - 1 + EVOLUTION_CASES.length) % EVOLUTION_CASES.length;
    scrollToItem(prevIndex);
  };

  const handleImageLoad = (id: number) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop";

  return (
    <section className="py-20 md:py-32 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.15),transparent_70%)] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-10 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 md:mb-20 gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <span className="text-green-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 block underline decoration-green-500/30 underline-offset-4">Hall da Fama Max Team</span>
            <h2 className="text-4xl md:text-8xl font-black text-white font-heading leading-none tracking-tighter uppercase mb-6">
              REAIS <span className="text-zinc-800">RESULTADOS</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl font-medium">
              Transformações brutas lapidadas com a curadoria técnica da nossa equipe.
            </p>
          </div>
          
          {/* Top Controls (Desktop) */}
          <div className="flex space-x-4 hidden md:flex">
            <button 
              onClick={prevCase} 
              className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:bg-green-500 hover:text-zinc-950 transition-all active:scale-95 shadow-2xl group"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={nextCase} 
              className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:bg-green-500 hover:text-zinc-950 transition-all active:scale-95 shadow-2xl group"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative group/carousel">
          {/* Floating Left Arrow */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-12 z-40 transition-all duration-500">
            <button 
              onClick={prevCase}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full glass border border-green-500/30 flex items-center justify-center text-white hover:bg-green-500 hover:text-zinc-950 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)] active:scale-90"
            >
              <ChevronLeft size={32} />
            </button>
          </div>

          {/* Floating Right Arrow */}
          <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-12 z-40 transition-all duration-500">
            <button 
              onClick={nextCase}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full glass border border-green-500/30 flex items-center justify-center text-white hover:bg-green-500 hover:text-zinc-950 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)] active:scale-90"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex overflow-x-auto scrollbar-hide gap-6 md:gap-10 pb-16 px-[5vw] md:px-[15vw] snap-x snap-mandatory relative"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {EVOLUTION_CASES.map((item, idx) => (
              <div 
                key={item.id}
                ref={el => { itemRefs.current[idx] = el; }}
                className={`flex-shrink-0 w-[85vw] md:w-[800px] snap-center transition-all duration-500 ease-out ${
                  activeIndex === idx ? 'opacity-100 scale-100' : 'opacity-40 scale-[0.94] blur-[1px]'
                }`}
              >
                <div className="bg-zinc-900/40 rounded-[40px] overflow-hidden border border-white/10 flex flex-col md:flex-row h-full min-h-[500px] shadow-2xl backdrop-blur-md group">
                  
                  {/* Image Container */}
                  <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-full bg-zinc-950 flex items-center justify-center overflow-hidden">
                    {!loadedImages[item.id] && (
                      <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 z-10 animate-pulse">
                        <Loader2 className="text-green-500 animate-spin" size={40} />
                      </div>
                    )}
                    <img 
                      src={item.image || FALLBACK_IMAGE} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-105 ${
                        loadedImages[item.id] ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => handleImageLoad(item.id)}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src !== FALLBACK_IMAGE) {
                          target.src = FALLBACK_IMAGE;
                        }
                      }}
                    />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-6 left-0 w-full px-6 flex justify-between items-start z-20 pointer-events-none">
                      <span className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/10 shadow-lg">Antes</span>
                      <span className="bg-green-500 px-4 py-2 rounded-full text-[10px] font-black text-zinc-950 uppercase tracking-widest shadow-xl">Depois</span>
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none"></div>
                  </div>
                  
                  {/* Content Container */}
                  <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-zinc-900/60 border-t md:border-t-0 md:border-l border-white/5 relative">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-green-500 transition-colors">
                          {item.name}
                        </h3>
                        <ShieldCheck size={28} className="text-green-500 flex-shrink-0" />
                      </div>
                      <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-10">Consultoria Verificada</p>
                      
                      <div className="grid grid-cols-1 gap-4 mb-10">
                        <div className="bg-black/40 p-5 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors">
                          <div className="flex items-center space-x-3 mb-1">
                            <Calendar size={14} className="text-green-500" />
                            <p className="text-zinc-500 text-[9px] uppercase font-black tracking-widest">Protocolo</p>
                          </div>
                          <p className="text-white font-bold text-base">{item.duration}</p>
                        </div>
                        <div className="bg-black/40 p-5 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors">
                          <div className="flex items-center space-x-3 mb-1">
                            <Target size={14} className="text-green-500" />
                            <p className="text-zinc-500 text-[9px] uppercase font-black tracking-widest">Objetivo Principal</p>
                          </div>
                          <p className="text-white font-bold text-base">{item.goal}</p>
                        </div>
                      </div>
                      
                      <p className="text-zinc-300 text-base md:text-lg leading-relaxed italic border-l-2 border-green-500/50 pl-6 py-2">
                        "{item.description}"
                      </p>
                    </div>
                    
                    <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-green-500 font-black text-[10px] uppercase tracking-[0.2em]">Padrão de Qualidade</span>
                            <span className="text-white font-black text-sm uppercase tracking-tighter">Max Team Performance</span>
                        </div>
                        <Trophy size={24} className="text-green-500/40" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-6 space-x-3">
          {EVOLUTION_CASES.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => scrollToItem(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                activeIndex === idx ? 'w-12 bg-green-500' : 'w-3 bg-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Evolution;
