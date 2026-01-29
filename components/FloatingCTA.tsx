
import React, { useState, useEffect } from 'react';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Aparece após rolar 80% da altura da janela (saindo do Hero)
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed bottom-6 left-0 right-0 z-50 px-4 transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-md mx-auto glass border border-green-500/30 p-2 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-between backdrop-blur-xl">
        <div className="flex items-center space-x-3 ml-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-white text-[10px] font-black uppercase tracking-widest leading-none">
            Consultoria <br/> em Tempo Real
          </span>
        </div>
        
        <a 
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-premium bg-green-500 text-zinc-950 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center space-x-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <MessageCircle size={16} />
          <span>Chamar no WhatsApp</span>
          <ChevronRight size={14} />
        </a>
      </div>
    </div>
  );
};

export default FloatingCTA;
