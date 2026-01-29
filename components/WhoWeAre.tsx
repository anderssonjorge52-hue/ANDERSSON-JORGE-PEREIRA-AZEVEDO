
import React from 'react';
import { History, Users, Globe, Award } from 'lucide-react';

const WhoWeAre: React.FC = () => {
  return (
    <section id="quem-somos" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1">
              <span className="text-green-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 block">Nossa História</span>
              <h2 className="text-4xl md:text-7xl font-black text-white font-heading leading-none tracking-tighter uppercase mb-8">
                QUEM <span className="text-zinc-800">SOMOS</span>
              </h2>
              
              <div className="space-y-6">
                <p className="text-zinc-300 text-lg md:text-xl leading-relaxed font-medium">
                  MaxTeam nasce em 2009 ainda no Facebook com intuito informativo sobre o mundo Fitness, curiosidades sobre o Bodybuilder, técnicas de treino, estudos sobre nutrição, cinesiologia e tudo que envolve alta performance no mundo da musculação... 
                </p>
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed italic border-l-2 border-green-500/30 pl-6">
                  Com textos cada vez maiores e em uma era onde os vídeos curtos ainda não reinavam a MaxTeam foi crescendo e atingiu a marca de 250 mil seguidores nos primeiros 4 anos de existência ainda no Facebook.
                </p>
                <p className="text-zinc-300 text-lg md:text-xl leading-relaxed font-medium">
                  Com a crescente da marca e a necessidade por protocolos individualizados nasceu então a MaxTeam que vocês conhecem hoje, uma equipe multidisciplinar que visa levar até você qualidade de vida e resultado de uma forma prática, simples e funcional.
                </p>
              </div>

              <div className="mt-12 p-8 glass rounded-[32px] border-green-500/20 bg-green-500/5">
                <p className="text-white font-black text-xl md:text-2xl uppercase tracking-tighter leading-tight italic">
                  "Venha fazer parte do nosso time de Elite, vem ser MaxTeam!!!"
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative group">
              <div className="relative z-10 grid grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-4 md:space-y-6 mt-8">
                  <div className="glass p-6 md:p-8 rounded-[32px] border-white/5 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2">
                    <History className="text-green-500 mb-4" size={32} />
                    <h4 className="text-white font-black uppercase tracking-tight text-lg mb-1">Fundada em</h4>
                    <p className="text-green-500 font-black text-3xl">2009</p>
                  </div>
                  <div className="glass p-6 md:p-8 rounded-[32px] border-white/5 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2">
                    <Users className="text-green-500 mb-4" size={32} />
                    <h4 className="text-white font-black uppercase tracking-tight text-lg mb-1">Comunidade</h4>
                    <p className="text-green-500 font-black text-3xl">250k+</p>
                  </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                  <div className="glass p-6 md:p-8 rounded-[32px] border-white/5 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2">
                    <Globe className="text-green-500 mb-4" size={32} />
                    <h4 className="text-white font-black uppercase tracking-tight text-lg mb-1">Alcance</h4>
                    <p className="text-green-500 font-black text-3xl">Global</p>
                  </div>
                  <div className="glass p-6 md:p-8 rounded-[32px] border-white/5 hover:border-green-500/30 transition-all duration-500 hover:-translate-y-2">
                    <Award className="text-green-500 mb-4" size={32} />
                    <h4 className="text-white font-black uppercase tracking-tight text-lg mb-1">Método</h4>
                    <p className="text-green-500 font-black text-3xl">Exclusivo</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-green-500/10 rounded-full scale-110 -z-10 animate-pulse"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
