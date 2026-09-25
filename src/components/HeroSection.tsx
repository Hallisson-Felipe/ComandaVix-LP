import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, Smartphone, Printer, Send } from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-600/5 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Modernize o atendimento do seu restaurante</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Seu restaurante mais ágil, <br className="hidden sm:inline" />
              <span className="text-gradient">do salão à cozinha.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Simplifique o atendimento com comandas digitais. Seus garçons registram pedidos pelo celular e a cozinha recebe tudo de forma organizada e instantânea.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href={getWhatsAppUrl("Olá! Gostaria de agendar uma demonstração gratuita do ComandaVix.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-base transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Agendar demonstração gratuita</span>
              </a>

              <a
                href="#como-funciona"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-semibold text-base transition-all duration-200 hover:border-zinc-600"
              >
                <span>Conhecer o sistema</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </a>
            </div>

            {/* Highlight points under CTA */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero papel no salão</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Impressão térmica direta</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Fácil para a equipe</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
              {/* Outer decorative glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 rounded-[44px] filter blur-xl -z-10" />

              {/* Smartphone Frame */}
              <div className="relative rounded-[42px] border-4 border-zinc-700 bg-zinc-950 p-3 shadow-2xl shadow-black/80">
                {/* Phone Speaker Notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-zinc-900 rounded-full flex items-center justify-center">
                  <div className="w-10 h-1.5 bg-zinc-700 rounded-full" />
                </div>

                {/* Inner Screen */}
                <div className="rounded-[32px] bg-zinc-900/90 border border-zinc-800 p-4 pt-7 text-left space-y-3 overflow-hidden select-none">
                  {/* App Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">ComandaVix Mobile</div>
                        <div className="text-[10px] text-zinc-400">Mesa 08 • Salão Principal</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Aberta
                    </span>
                  </div>

                  {/* Order items preview */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Itens selecionados (3)
                    </div>

                    <div className="p-2 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-white">2x Smash Burger Especial</div>
                        <div className="text-[10px] text-emerald-400">Obs: Sem cebola, ponto bem passado</div>
                      </div>
                      <span className="text-xs font-bold text-zinc-200">R$ 68,00</span>
                    </div>

                    <div className="p-2 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-white">1x Batata Rústica c/ Cheddar</div>
                        <div className="text-[10px] text-zinc-400">Padrão</div>
                      </div>
                      <span className="text-xs font-bold text-zinc-200">R$ 28,00</span>
                    </div>

                    <div className="p-2 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium text-white">2x Suco Natural de Laranja</div>
                        <div className="text-[10px] text-zinc-400">Com gelo</div>
                      </div>
                      <span className="text-xs font-bold text-zinc-200">R$ 18,00</span>
                    </div>
                  </div>

                  {/* Send Button Simulation */}
                  <div className="pt-2">
                    <button className="w-full py-2.5 px-3 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/30">
                      <Send className="w-3.5 h-3.5 fill-current" />
                      <span>Enviar Pedido p/ Cozinha</span>
                    </button>
                  </div>

                  {/* Notification floating pill */}
                  <div className="p-2 rounded-xl bg-zinc-950/90 border border-emerald-500/40 text-[10px] text-zinc-300 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Impressão automática acionada na Cozinha</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge Kitchen Connection */}
              <div className="absolute -bottom-4 -left-4 sm:-left-6 p-3 rounded-2xl glass-panel border border-emerald-500/30 shadow-xl flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Printer className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Impressora Térmica</div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Conectada e pronta
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
