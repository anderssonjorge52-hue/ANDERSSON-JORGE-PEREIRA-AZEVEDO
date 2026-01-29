
import React from 'react';
import { ShoppingCart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const HeroElite: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Dinâmico */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(34,197,94,0.15),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(192,255,0,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Lado Esquerdo: Conteúdo */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full mb-8 animate-bounce">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-green-500 font-black text-[10px] uppercase tracking-[0.2em]">Sua Performance Começa Aqui</span>
            </div>

            <h1 className="text-5xl md:text-9xl font-black text-white font-heading leading-[0.85] tracking-tighter uppercase mb-8">
              MAXTEM: O <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-lime-400 italic">ÁPICE</span> DA <br/>
              PERFORMANCE.
            </h1>

            <p className="text-zinc-400 text-xl md:text-2xl font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              Suplementação de elite e nutrição estratégica para quem busca o topo. Onde a ciência encontra o resultado real.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <a 
                href={WHATSAPP_URL}
                className="btn-premium group bg-green-500 text-zinc-950 px-10 py-6 rounded-2xl font-black text-lg flex items-center space-x-3 shadow-[0_20px_50px_rgba(34,197,94,0.4)] hover:scale-105 transition-all w-full sm:w-auto text-center justify-center"
              >
                <span>QUERO MINHA EVOLUÇÃO</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </a>
              
              <div className="flex flex-col items-center lg:items-start text-zinc-500">
                <div className="flex items-center space-x-2 text-white font-bold mb-1">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Produtos Originais</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest font-black opacity-60">Envio para todo Brasil</p>
              </div>
            </div>
          </div>

          {/* Lado Direito: Visual Dinâmico */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 animate-float">
               <img 
                src="https://i.ibb.co/VpBffvwj/Whats-App-Image-2026-01-27-at-11-01-27.jpg" 
                alt="Whey Elite" 
                className="w-[500px] h-auto rounded-[60px] shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/5 rotate-6 hover:rotate-0 transition-all duration-700"
              />
              <div className="absolute -bottom-10 -right-10 glass p-6 rounded-3xl border-green-500/30 animate-pulse">
                <p className="text-green-500 font-black text-4xl font-heading">TOP #1</p>
                <p className="text-white text-[10px] uppercase font-black tracking-widest">Qualidade Pura</p>
              </div>
            </div>
            
            {/* Decorações Flutuantes */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 blur-[60px] rounded-full"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-lime-500/10 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroElite;
