
import React from 'react';
import { CheckCircle2, Award, HeartHandshake, Zap } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { title: "Qualidade Certificada", text: "Produtos selecionados de marcas conceituadas com laudo técnico.", icon: Award },
    { title: "Consultoria Técnica", text: "Ajudamos você a escolher a suplementação ideal.", icon: HeartHandshake },
    { title: "Preços Justos", text: "O melhor custo-benefício para quem não abre mão da pureza.", icon: Zap },
    { title: "Resultados Reais", text: "Nutrição estratégica para evolução de alta performance.", icon: CheckCircle2 },
  ];

  return (
    <section className="py-32 bg-zinc-950 text-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-10 relative z-10">
        <div className="text-center mb-24">
          <span className="text-green-500 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Diferenciais Max</span>
          <h2 className="text-5xl md:text-7xl font-black font-heading mb-6 tracking-tighter uppercase leading-none">
            POR QUE ESCOLHER A <span className="text-green-500">MAX TEAM</span>?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group glass p-10 rounded-[40px] hover:bg-white/5 transition-all duration-500 text-center border-white/5 hover:border-green-500/20 hover:-translate-y-2"
            >
              <div className="bg-zinc-900 w-20 h-20 rounded-[28px] flex items-center justify-center text-green-500 mx-auto mb-8 group-hover:scale-110 group-hover:bg-green-500 group-hover:text-zinc-950 transition-all duration-500 shadow-2xl">
                <feature.icon size={36} />
              </div>
              <h4 className="font-black text-xl mb-4 uppercase tracking-tight text-white group-hover:text-green-500 transition-colors leading-none">{feature.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Visual Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500/20 to-transparent"></div>
    </section>
  );
};

export default Features;
