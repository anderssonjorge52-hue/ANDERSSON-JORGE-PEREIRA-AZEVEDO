
import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Loja', href: '#loja-online' },
    { name: 'Evolução', href: '#evolucao' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const HeaderLogo = () => (
    <div 
      className="flex items-center group cursor-pointer"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Logo className="h-10 md:h-14 transition-transform duration-500 group-hover:scale-105" />
    </div>
  );

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 px-4 md:px-10 ${
        scrolled ? 'top-4' : 'top-0'
      }`}
    >
      <div 
        className={`mx-auto max-w-7xl transition-all duration-500 rounded-2xl flex justify-between items-center ${
          scrolled 
          ? 'glass py-2 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' 
          : 'bg-transparent py-6 px-4'
        }`}
      >
        <HeaderLogo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-semibold text-zinc-400 hover:text-green-500 transition-all text-sm uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-zinc-950 px-6 py-2.5 rounded-full font-bold text-sm flex items-center space-x-2 transition-all hover:bg-green-500 hover:text-white hover:scale-105 active:scale-95 shadow-lg"
          >
            <MessageCircle size={16} />
            <span>CONSULTORIA</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2 z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`fixed inset-0 bg-zinc-950/98 z-40 transition-all duration-500 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-3xl font-black text-white hover:text-green-500 uppercase tracking-tighter"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-zinc-950 px-10 py-4 rounded-full font-black text-lg flex items-center space-x-2"
          >
            <MessageCircle size={24} />
            <span>WHATSAPP</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
