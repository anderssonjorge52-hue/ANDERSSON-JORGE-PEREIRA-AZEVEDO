
import React, { useState, useEffect } from 'react';
import { ChevronRight, Zap, Target } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStore = (e: React.MouseEvent) => {
    e.preventDefault();
    const storeSection = document.getElementById('loja-online');
    if (storeSection) {
      storeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-20 overflow-hidden bg-zinc-950">
      {/* Parallax Background Container */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px)`,
          willChange: 'transform'
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_70%)] animate-pulse"></div>
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Performance gym background" 
          className="w-full h-full object-cover opacity-20 md:opacity-30 mix-blend-luminosity scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 glass border border-green-500/20 text-green-500 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black tracking-[0.2em] mb-6 md:mb-8 uppercase animate-float">
            <Zap size={12} className="fill-green-500" />
            <span>Evolução Máxima Garantida</span>
          </div>
          
          <h1 className="text-4xl md:text-8xl font-black text-white font-heading leading-tight md:leading-[0.9] mb-6 md:mb-8 tracking-tighter uppercase opacity-0 translate-y-8 animate-[reveal_1s_ease_forwards]">
            A CIÊNCIA DA <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 italic">PERFORMANCE</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-zinc-400 mb-10 md:mb-12 leading-relaxed max-w-2xl mx-auto font-medium opacity-0 translate-y-8 animate-[reveal_1s_ease_0.2s_forwards]">
            Não é apenas suplementação. É curadoria técnica para quem busca o máximo rendimento.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-6 justify-center opacity-0 translate-y-8 animate-[reveal_1s_ease_0.4s_forwards]">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium group bg-green-500 text-zinc-950 px-8 py-4 md:px-10 md:py-5 rounded-2xl font-black text-base md:text-lg flex items-center justify-center space-x-3 shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <span>CONSULTORIA ESPECIALIZADA</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button 
              onClick={scrollToStore}
              className="btn-premium glass hover:bg-white/10 text-white px-8 py-4 md:px-10 md:py-5 rounded-2xl font-black text-base md:text-lg flex items-center justify-center transition-all border border-white/10 active:scale-95 hover:scale-105"
            >
              <Target size={18} className="mr-2" />
              LOJA ONLINE
            </button>
          </div>
          
          <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto border-t border-white/5 pt-10 md:pt-12 opacity-0 animate-[reveal_1s_ease_0.6s_forwards]">
            <div className="transition-transform cursor-default">
              <p className="text-3xl md:text-4xl font-black text-white font-heading tracking-tighter">2k+</p>
              <p className="text-zinc-500 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Membros Ativos</p>
            </div>
            <div className="transition-transform cursor-default">
              <p className="text-3xl md:text-4xl font-black text-green-500 font-heading tracking-tighter">100%</p>
              <p className="text-zinc-500 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Pureza Lauda</p>
            </div>
            <div className="transition-transform cursor-default">
              <p className="text-3xl md:text-4xl font-black text-white font-heading tracking-tighter">24h</p>
              <p className="text-zinc-500 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Entrega CWB</p>
            </div>
            <div className="transition-transform cursor-default">
              <p className="text-3xl md:text-4xl font-black text-white font-heading tracking-tighter">VIP</p>
              <p className="text-zinc-500 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Suporte</p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes reveal {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
