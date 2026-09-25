import React, { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';


export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel border-b border-emerald-500/10 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Nome ComandaVix */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform duration-200">
              <UtensilsCrossed className="w-5 h-5 text-zinc-950 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white flex items-center">
                Comanda<span className="text-emerald-400">Vix</span>
              </span>
              <span className="text-[10px] uppercase font-medium tracking-wider text-emerald-400/80 -mt-1">
                Comandas Digitais
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#inicio"
              className="text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              Início
            </a>
            <a
              href="#como-funciona"
              className="text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              Como funciona
            </a>
            <a
              href="#beneficios"
              className="text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              Benefícios
            </a>
            <a
              href="#contato"
              className="text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              Contato
            </a>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href={getWhatsAppUrl("Olá! Gostaria de agendar uma demonstração gratuita do ComandaVix.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-all duration-200 shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Agendar demonstração</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 focus:outline-none"
            aria-label="Abrir menu"
          >
            {isOpen ? <X className="w-6 h-6 text-emerald-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden mt-3 p-4 rounded-2xl glass-panel border border-zinc-800 animate-fadeIn">
            <nav className="flex flex-col space-y-3">
              <a
                href="#inicio"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-lg text-zinc-200 hover:text-emerald-400 hover:bg-zinc-800/40 font-medium text-base transition-colors"
              >
                Início
              </a>
              <a
                href="#como-funciona"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-lg text-zinc-200 hover:text-emerald-400 hover:bg-zinc-800/40 font-medium text-base transition-colors"
              >
                Como funciona
              </a>
              <a
                href="#beneficios"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-lg text-zinc-200 hover:text-emerald-400 hover:bg-zinc-800/40 font-medium text-base transition-colors"
              >
                Benefícios
              </a>
              <a
                href="#contato"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-lg text-zinc-200 hover:text-emerald-400 hover:bg-zinc-800/40 font-medium text-base transition-colors"
              >
                Contato
              </a>
              <div className="pt-2">
                <a
                  href={getWhatsAppUrl("Olá! Gostaria de agendar uma demonstração gratuita do ComandaVix.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/20"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Agendar demonstração</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
