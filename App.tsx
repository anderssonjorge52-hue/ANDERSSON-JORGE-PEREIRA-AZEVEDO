
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HeroCarousel from './components/HeroCarousel';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Evolution from './components/Evolution';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import WhoWeAre from './components/WhoWeAre';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

const App: React.FC = () => {
  // Garantir que as seções visíveis no topo carreguem sem a dependência do script de reveal
  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <FloatingCTA />
      <main>
        {/* As seções iniciais NÃO usam a classe 'reveal' para garantir visibilidade imediata */}
        <section id="home">
          <HeroCarousel />
          <Hero />
        </section>
        
        {/* Seções abaixo da dobra usam reveal para performance e estética */}
        <section className="reveal" id="sobre"><About /></section>
        <section className="reveal" id="servicos"><Services /></section>
        <section className="reveal" id="loja-online"><Products /></section>
        <section className="reveal" id="evolucao"><Evolution /></section>
        <section className="reveal"><Features /></section>
        <section className="reveal" id="depoimentos"><Testimonials /></section>
        <section className="reveal"><WhoWeAre /></section>
        <section className="reveal"><FinalCTA /></section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
