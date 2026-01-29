
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const HeroCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  const slides = [
    {
      image: "https://i.ibb.co/PkbTH20/Chat-GPT-Image-28-de-jan-de-2026-20-32-57.png",
      alt: "Banner 1 - Creatina Max Performance"
    },
    {
      image: "https://i.ibb.co/bg0sDJzc/Chat-GPT-Image-28-de-jan-de-2026-20-47-01.png",
      alt: "Banner 2 - Elite Nutrition"
    },
    {
      image: "https://i.ibb.co/774SzhQ/Chat-GPT-Image-28-de-jan-de-2026-18-51-20.png",
      alt: "Banner 3 - Ciência da Suplementação"
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    setIsMounted(true);
    if (slides.length <= 1) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, slides.length]);

  const hasMultipleSlides = slides.length > 1;

  return (
    <section className="relative w-full bg-zinc-950 pt-20 md:pt-32 pb-4 md:pb-12 overflow-hidden">
      <div className={`container mx-auto px-0 md:px-10 transition-all duration-1000 ease-out transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        
        {/* Moldura de Impacto Máximo */}
        <div className="relative mx-auto max-w-7xl group/frame">
          
          {/* Efeito de brilho de fundo para profundidade */}
          <div className="absolute -inset-4 bg-green-500/5 blur-[100px] opacity-40 rounded-full hidden md:block"></div>
          
          {/* 
             CONTAINER DE DESTAQUE:
             Ajustamos para aspect-[1/1.1] no mobile para garantir que o banner ocupe 
             uma área significativa da tela inicial, mantendo object-contain para não cortar a arte.
          */}
          <div className="relative aspect-[1/1.1] md:aspect-[2.2/1] w-full overflow-hidden md:rounded-[48px] border-y md:border-[3px] border-white/5 shadow-[0_0_60px_rgba(0,0,0,0.9)] bg-zinc-950">
            
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center justify-center ${
                  index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02] pointer-events-none'
                }`}
              >
                <a 
                  href="https://w.app/zn6ukh" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full h-full flex items-center justify-center cursor-pointer"
                >
                  <img 
                    src={slide.image} 
                    alt={slide.alt} 
                    className="w-full h-full object-contain md:object-cover lg:object-contain select-none" 
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </a>
              </div>
            ))}

            {/* Navegação Manual Premium */}
            {hasMultipleSlides && (
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-4 md:px-6 z-20 pointer-events-none opacity-0 group-hover/frame:opacity-100 transition-all duration-500">
                <button 
                  onClick={prevSlide} 
                  className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full glass border border-white/10 flex items-center justify-center text-white/40 hover:text-green-500 hover:border-green-500/50 hover:bg-green-500/10 transition-all active:scale-90"
                >
                  <ChevronLeft size={24} className="md:w-8 md:h-8" />
                </button>
                <button 
                  onClick={nextSlide} 
                  className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full glass border border-white/10 flex items-center justify-center text-white/40 hover:text-green-500 hover:border-green-500/50 hover:bg-green-500/10 transition-all active:scale-90"
                >
                  <ChevronRight size={24} className="md:w-8 md:h-8" />
                </button>
              </div>
            )}

            {/* Indicadores Dinâmicos */}
            {hasMultipleSlides && (
              <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1 md:h-1.5 rounded-full transition-all duration-700 ${
                      currentIndex === idx 
                      ? 'w-10 md:w-12 bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)]' 
                      : 'w-2 md:w-3 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Camada de acabamento interno */}
            <div className="absolute inset-0 pointer-events-none shadow-[inner_0_0_80px_rgba(0,0,0,0.6)] md:rounded-[inherit]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
