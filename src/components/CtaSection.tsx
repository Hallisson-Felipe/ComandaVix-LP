import React from 'react';
import { MessageCircle, ArrowRight, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';

export const CtaSection: React.FC = () => {
  return (
    <section id="contato" className="py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/20 to-zinc-950 pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-500/15 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-emerald-500/30 text-center space-y-8 relative overflow-hidden shadow-2xl">
          {/* Subtle top pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Atendimento Rápido via WhatsApp</span>
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Pronto para modernizar o atendimento do seu restaurante?
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
              Conheça o ComandaVix e descubra como a tecnologia pode simplificar a rotina do seu estabelecimento, eliminar erros e encantar seus clientes.
            </p>
          </div>

          {/* Direct WhatsApp CTA Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl("Olá! Conheci o ComandaVix e gostaria de saber mais sobre o sistema.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-base transition-all duration-200 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Falar no WhatsApp agora</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Value points under CTA */}
          <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Sem compromisso</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Resposta rápida</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Tire todas as suas dúvidas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
