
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
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full bg-zinc-950 pt-20 md:pt-32 pb-4 md:pb-12 overflow-hidden">
      <div className={`container mx-auto px-0 md:px-10 transition-opacity duration-1000 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative mx-auto max-w-7xl group/frame">
          <div className="absolute -inset-4 bg-green-500/5 blur-[100px] opacity-40 rounded-full hidden md:block"></div>
          
          <div className="relative aspect-[1/1.1] md:aspect-[2.2/1] w-full overflow-hidden md:rounded-[48px] border-y md:border-[3px] border-white/5 shadow-2xl bg-zinc-950">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center justify-center ${
                  index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <a 
                  href="https://w.app/zn6ukh" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full h-full flex items-center justify-center"
                >
                  <img 
                    src={slide.image} 
                    alt={slide.alt} 
                    className="w-full h-full object-contain md:object-cover lg:object-contain" 
                    referrerPolicy="no-referrer"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </a>
              </div>
            ))}

            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-4 z-20 pointer-events-none opacity-0 group-hover/frame:opacity-100 transition-opacity">
              <button onClick={prevSlide} className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full glass flex items-center justify-center text-white/50 hover:text-green-500 transition-all">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextSlide} className="pointer-events-auto w-10 h-10 md:w-14 md:h-14 rounded-full glass flex items-center justify-center text-white/50 hover:text-green-500 transition-all">
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    currentIndex === idx ? 'w-10 bg-green-500' : 'w-2 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
