import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Contato Rápido WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar conosco no WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full border-2 border-zinc-950 animate-pulse" />
        <MessageCircle className="w-7 h-7 fill-current" />
        
        {/* Tooltip on hover for desktop */}
        <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg">
          Dúvidas? Fale no WhatsApp
        </span>
      </a>
    </aside>
  );
};
