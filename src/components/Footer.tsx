import React from 'react';
import { UtensilsCrossed, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';


export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-zinc-800/60">
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-zinc-950">
                <UtensilsCrossed className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold text-white">
                Comanda<span className="text-emerald-400">Vix</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm">
              Sistema de comandas digitais para restaurantes, bares e hamburguerias.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-zinc-300">
            <a href="#inicio" className="hover:text-emerald-400 transition-colors">
              Início
            </a>
            <a href="#como-funciona" className="hover:text-emerald-400 transition-colors">
              Como funciona
            </a>
            <a href="#demonstracao" className="hover:text-emerald-400 transition-colors">
              Demonstração
            </a>
            <a href="#beneficios" className="hover:text-emerald-400 transition-colors">
              Benefícios
            </a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">
              Dúvidas
            </a>
            <a href="#contato" className="hover:text-emerald-400 transition-colors">
              Contato
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ComandaVix"
              className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 hover:text-emerald-400 text-zinc-300 flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>© {currentYear} ComandaVix. Todos os direitos reservados.</p>
          <p className="text-[11px] text-zinc-400">
            Comandas digitais sem papel, salão e cozinha sincronizados.
          </p>
        </div>
      </div>
    </footer>
  );
};
