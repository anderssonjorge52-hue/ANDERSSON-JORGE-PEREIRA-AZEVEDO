
import React from 'react';
import { Phone, Instagram, MapPin } from 'lucide-react';
import { WHATSAPP_URL, INSTAGRAM_URL } from '../constants';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <Logo className="h-10 w-auto" />
            </div>
            <p className="text-zinc-500 mb-8 leading-relaxed font-medium">
              A ciência da performance levada a sério. Curadoria técnica para resultados extraordinários.
            </p>
            <div className="flex space-x-4">
              <a 
                href={INSTAGRAM_URL} 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-green-500 hover:text-zinc-950 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-[0.2em] mb-8 text-white">Navegação</h4>
            <ul className="space-y-4 text-zinc-500 font-bold uppercase text-xs tracking-widest">
              <li><a href="#home" className="hover:text-green-500 transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-green-500 transition-colors">Nossa Identidade</a></li>
              <li><a href="#loja-online" className="hover:text-green-500 transition-colors">Loja Online</a></li>
              <li><a href="#evolucao" className="hover:text-green-500 transition-colors">Resultados</a></li>
              <li><a href="#depoimentos" className="hover:text-green-500 transition-colors">Feedback</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-black text-sm uppercase tracking-[0.2em] mb-8 text-white">Suporte Técnico</h4>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="bg-green-500 p-3 rounded-xl text-zinc-950 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                    <Phone size={18} />
                  </div>
                  <a 
                    href={WHATSAPP_URL} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-zinc-400 text-sm font-medium hover:text-green-500 transition-colors tracking-tight"
                  >
                    (41) 99796-3122
                  </a>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="glass p-3 rounded-xl text-green-500 group-hover:bg-green-500 group-hover:text-zinc-950 transition-all">
                    <MapPin size={18} />
                  </div>
                  <span className="text-zinc-400 text-sm font-medium uppercase tracking-tight">Curitiba, PR - Brasil</span>
                </div>
              </div>
            </div>
            
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center space-x-3 bg-white text-zinc-950 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-green-500 hover:text-white transition-all shadow-xl"
            >
              <Phone size={18} />
              <span>Chamar Consultor</span>
            </a>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} MAX TEAM PERFORMANCE NUTRITION. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
