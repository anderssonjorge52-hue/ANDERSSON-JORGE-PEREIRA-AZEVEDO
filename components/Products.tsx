
import { MessageCircle, Star, Filter } from 'lucide-react';
import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { PRODUCTS, WHATSAPP_URL } from '../constants';
import { Product } from '../types';

type CategoryType = 'all' | 'whey' | 'creatina' | 'encapsulados' | 'pre-treino';

// Componente de Card Memoizado para Performance
const ProductCard = React.memo(({ 
  product, 
  isActive, 
  index 
}: { 
  product: Product; 
  isActive: boolean; 
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const FALLBACK_PRODUCT = "https://images.unsplash.com/photo-1593095191850-2a7633990ef7?q=80&w=800&auto=format&fit=crop";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05, rootMargin: '200px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`product-card flex-shrink-0 w-[80vw] sm:w-[400px] snap-center transition-all duration-300 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${
        isActive ? 'scale-100 opacity-100 z-10' : 'scale-[0.98] opacity-80 z-0'
      }`}
      style={{ 
        transitionDelay: isVisible ? '0ms' : `${Math.min(index * 20, 200)}ms`,
        contain: 'layout'
      }}
    >
      <div className="group relative h-full flex flex-col">
        <div className={`absolute -inset-1 bg-gradient-to-b from-green-500/20 to-transparent rounded-[32px] blur-xl transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></div>
        
        <div className={`relative bg-zinc-900 rounded-[30px] overflow-hidden border flex flex-col h-full transition-all duration-300 ${isActive ? 'border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.15)]' : 'border-white/5 group-hover:border-green-500/30'}`}>
          
          <div className="aspect-[4/5] relative overflow-hidden bg-black/40">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 p-8"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src !== FALLBACK_PRODUCT) target.src = FALLBACK_PRODUCT;
              }}
            />
            
            <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full z-10">
              <div className="flex items-center space-x-1">
                <Star size={10} className="text-green-500 fill-green-500" />
                <span className="text-[9px] text-white font-black tracking-widest uppercase">TOP PERFORMANCE</span>
              </div>
            </div>
          </div>
          
          <div className="p-8 flex flex-col flex-grow">
            <h3 className={`font-black text-xl mb-3 leading-tight tracking-tight uppercase min-h-[3rem] line-clamp-2 transition-colors ${isActive ? 'text-green-500' : 'text-white group-hover:text-green-500'}`}>
              {product.name}
            </h3>
            
            <p className="text-zinc-500 text-sm mb-6 flex-grow leading-relaxed font-medium">
              {product.description}
            </p>

            <div className={`p-4 rounded-2xl mb-6 border transition-colors ${isActive ? 'bg-zinc-950 border-green-500/20' : 'bg-zinc-950/50 border-white/5 group-hover:bg-zinc-950'}`}>
              <p className="text-green-500 text-[10px] font-black uppercase tracking-widest mb-1">Destaque:</p>
              <p className="text-white text-xs font-bold leading-relaxed italic opacity-80 line-clamp-2">"{product.benefit}"</p>
            </div>

            <div className="mt-auto">
              <div className="flex items-center justify-between mb-6">
                {product.price ? (
                  <div>
                    <span className="text-zinc-500 text-[9px] uppercase font-black tracking-widest block mb-0.5">Preço Sugerido</span>
                    <span className={`text-3xl font-black tracking-tighter transition-colors ${isActive ? 'text-green-500' : 'text-white group-hover:text-green-500'}`}>R$ {product.price.toFixed(2).replace('.', ',')}</span>
                  </div>
                ) : (
                  <span className="text-green-500 text-[10px] font-black tracking-widest uppercase border-b border-green-500/30 pb-1">Sob Consulta</span>
                )}
              </div>
              
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-premium w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all ${isActive ? 'bg-green-500 text-zinc-950 animate-dynamic-button' : 'bg-white text-zinc-950 group-hover:bg-green-500 group-hover:text-white'}`}
              >
                <MessageCircle size={18} />
                <span>Comprar Agora</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef<number | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const categories = useMemo(() => [
    { id: 'all', label: 'Todos' },
    { id: 'whey', label: 'Whey Protein' },
    { id: 'creatina', label: 'Creatinas' },
    { id: 'encapsulados', label: 'Encapsulados' },
    { id: 'pre-treino', label: 'Pré-treino' },
  ], []);

  useEffect(() => {
    setActiveIndex(0);
    cardRefs.current = [];
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'instant' as any });
    }
  }, [selectedCategory]);

  const scrollToItem = useCallback((index: number) => {
    const targetCard = cardRefs.current[index];
    if (targetCard) {
      isProgrammaticScroll.current = true;
      
      targetCard.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
      
      setActiveIndex(index);

      if (scrollTimeout.current) window.clearTimeout(scrollTimeout.current);
      scrollTimeout.current = window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500);
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current || !scrollRef.current) return;

    requestAnimationFrame(() => {
      if (!scrollRef.current) return;

      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const containerCenter = scrollPosition + container.offsetWidth / 2;

      let closestIndex = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const itemCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(itemCenter - containerCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      if (closestIndex !== activeIndex) {
        setActiveIndex(closestIndex);
      }
    });
  }, [activeIndex]);

  return (
    <section id="loja-online" className="py-20 md:py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <span className="text-green-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs mb-3 md:mb-4 block">LOJA ONLINE</span>
            <h2 className="text-4xl md:text-7xl font-black text-white font-heading leading-none tracking-tighter uppercase">
              VITRINE <span className="text-zinc-800">MAX TEAM</span>
            </h2>
          </div>
        </div>

        <div className="flex overflow-x-auto scrollbar-hide space-x-4 mb-12 md:mb-16 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as CategoryType)}
              className={`flex-shrink-0 px-8 py-3.5 rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 border ${
                selectedCategory === cat.id 
                ? 'bg-green-500 text-zinc-950 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]' 
                : 'bg-zinc-900/50 text-zinc-500 border-white/5 hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative">
          {filteredProducts.length > 0 ? (
            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto scrollbar-hide gap-6 md:gap-10 pb-12 snap-x snap-mandatory px-4 md:px-0"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredProducts.map((product, idx) => (
                <div 
                  key={`${product.id}-${selectedCategory}`}
                  /* DO NOT return the value from ref assignment to avoid TS error */
                  ref={el => { cardRefs.current[idx] = el; }}
                  className="snap-center flex-shrink-0"
                >
                  <ProductCard 
                    product={product} 
                    isActive={activeIndex === idx} 
                    index={idx}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center glass rounded-[40px] border border-white/5">
              <Filter className="mx-auto text-zinc-800 mb-6" size={60} />
              <h3 className="text-white font-black text-2xl uppercase tracking-tighter mb-2">Sem produtos nesta categoria</h3>
              <p className="text-zinc-500">Estamos atualizando nosso estoque. Volte em breve!</p>
            </div>
          )}
        </div>

        {filteredProducts.length > 0 && (
          <div className="flex justify-center items-center space-x-2 mt-4">
            {filteredProducts.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => scrollToItem(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeIndex === idx ? 'w-10 bg-green-500' : 'w-2 bg-zinc-800'
                }`}
                aria-label={`Ir para produto ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
