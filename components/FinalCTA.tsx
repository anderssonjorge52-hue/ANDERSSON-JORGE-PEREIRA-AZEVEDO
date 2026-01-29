
import React from 'react';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-green-500"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(0,0,0,0.2),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 md:px-10 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-9xl font-black text-zinc-950 font-heading mb-8 md:mb-10 leading-none md:leading-[0.8] tracking-tighter uppercase">
            NÃO ESPERE A <br/> <span className="text-white">SORTE.</span> <br/> ESCOLHA A <br/> <span className="text-white">CIÊNCIA.</span>
          </h2>
          <p className="text-zinc-900 text-lg md:text-2xl mb-12 md:mb-16 max-w-2xl mx-auto font-bold uppercase tracking-tight leading-snug">
            Seu corpo é seu maior ativo. Invista na suplementação que realmente entrega o que promete.
          </p>
          
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center space-x-4 md:space-x-6 bg-zinc-950 text-white px-8 py-5 md:px-12 md:py-7 rounded-2xl md:rounded-3xl font-black text-xl md:text-2xl hover:scale-105 transition-all shadow-xl"
          >
            <MessageSquare size={24} className="text-green-500 md:w-8 md:h-8" />
            <span className="uppercase tracking-tighter">Iniciar Evolução</span>
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform md:w-8 md:h-8" />
          </a>
          
          <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10 opacity-60 grayscale brightness-0">
              <div className="h-10 w-20 md:h-12 md:w-24 bg-zinc-900/20 rounded"></div>
              <div className="h-10 w-20 md:h-12 md:w-24 bg-zinc-900/20 rounded"></div>
              <div className="h-10 w-20 md:h-12 md:w-24 bg-zinc-900/20 rounded"></div>
              <div className="h-10 w-20 md:h-12 md:w-24 bg-zinc-900/20 rounded"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
