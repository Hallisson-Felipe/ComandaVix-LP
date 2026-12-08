import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Smartphone,
  Printer,
  Send,
  Check,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';

interface HeroOrderItem {
  id: string;
  qty: number;
  name: string;
  note: string;
  price: number;
}

const initialItems: HeroOrderItem[] = [
  { id: 'burger', qty: 2, name: 'Smash Burger Especial', note: 'Obs: Sem cebola, ao ponto', price: 34 },
  { id: 'fries', qty: 1, name: 'Batata Rústica c/ Cheddar', note: 'Porção média', price: 28 },
  { id: 'juice', qty: 2, name: 'Suco Natural de Laranja', note: 'Com gelo e açúcar', price: 9 },
];

export const HeroSection: React.FC = () => {
  const [items, setItems] = useState<HeroOrderItem[]>(initialItems);
  const [sent, setSent] = useState(false);

  const total = items.reduce((acc, item) => acc + item.qty * item.price, 0);
  const totalCount = items.reduce((acc, item) => acc + item.qty, 0);

  const handleAdjustQty = (id: string, delta: number) => {
    if (sent) setSent(false);
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, Math.min(9, item.qty + delta)) } : item
      )
    );
  };

  const handleSendOrder = () => {
    setSent(true);
  };

  return (
    <section id="inicio" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Subtle architectural dot grid with radial fade */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-20"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
        }}
      />

      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[520px] bg-emerald-500/12 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-24 right-8 w-80 h-80 bg-teal-500/8 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider shadow-sm shadow-emerald-500/10">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Modernize o atendimento do seu restaurante</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Seu restaurante mais ágil, <br className="hidden sm:inline" />
              <span className="text-gradient">do salão à cozinha.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-zinc-300/90 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Elimine o bloquinho de papel. Seus garçons lançam pedidos pelo celular em segundos e a cozinha recebe tudo organizado com{' '}
              <span className="text-white font-medium">impressão térmica automática</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href={getWhatsAppUrl("Olá! Gostaria de agendar uma demonstração gratuita do ComandaVix.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-base transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Agendar demonstração gratuita</span>
              </a>

              <a
                href="#demonstracao"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 border border-zinc-700/80 font-semibold text-base transition-all duration-200 hover:border-emerald-500/40"
              >
                <span>Testar prévia ao vivo</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </a>
            </div>

            {/* Highlight points under CTA */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-y-2.5 gap-x-6 text-xs sm:text-sm text-zinc-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero papel no salão</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Impressão térmica 58mm e 80mm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Treinamento em minutos</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Visual Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[350px] sm:max-w-[370px]">
              {/* Outer decorative glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-500/25 via-teal-500/10 to-transparent rounded-[48px] filter blur-2xl -z-10" />

              {/* Floating Speed Pill (Top Right) */}
              <div className="hidden sm:flex absolute -top-4 -right-5 z-20 px-3.5 py-2 rounded-2xl glass-panel border border-emerald-500/30 shadow-xl items-center gap-2 animate-fadeIn">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] font-bold text-white leading-tight">Envio instantâneo</div>
                  <div className="text-[10px] text-emerald-400">Sem ir até o balcão</div>
                </div>
              </div>

              {/* Smartphone Frame */}
              <div className="relative rounded-[42px] border-[5px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl shadow-black/90 ring-1 ring-white/10">
                {/* Phone Speaker Notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-zinc-900 rounded-full flex items-center justify-center z-10">
                  <div className="w-10 h-1.5 bg-zinc-700 rounded-full" />
                </div>

                {/* Inner Screen */}
                <div className="rounded-[32px] bg-zinc-900/95 border border-zinc-800/90 p-4 pt-8 text-left space-y-3 overflow-hidden">
                  {/* App Header */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">ComandaVix Mobile</div>
                        <div className="text-[10px] text-zinc-400">Mesa 08 • Salão Principal</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Aberta
                    </span>
                  </div>

                  {/* Order items preview */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      <span>Itens selecionados ({totalCount})</span>
                      <span className="text-emerald-400/90 normal-case font-medium">Toque p/ ajustar</span>
                    </div>

                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-xl bg-zinc-800/75 border border-zinc-700/50 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {item.qty}x {item.name}
                          </div>
                          <div className="text-[10px] text-emerald-400/90 truncate">{item.note}</div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(item.id, -1)}
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            className="w-5 h-5 rounded-md bg-zinc-700/80 hover:bg-zinc-600 text-zinc-200 text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(item.id, 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            className="w-5 h-5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Subtotal */}
                  <div className="flex items-center justify-between px-1 pt-1 text-xs">
                    <span className="text-zinc-400 font-medium">Total da rodada</span>
                    <span className="text-white font-bold">
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  {/* Send Button Simulation */}
                  <div className="pt-1">
                    {!sent ? (
                      <button
                        type="button"
                        onClick={handleSendOrder}
                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/30 transition-all active:scale-[0.98] cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 fill-current" />
                        <span>Enviar Pedido p/ Cozinha</span>
                      </button>
                    ) : (
                      <div className="w-full py-2 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold text-xs flex items-center justify-between gap-2 animate-fadeIn">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-4 h-4 text-emerald-400" />
                          Comanda #1042 impressa!
                        </span>
                        <button
                          type="button"
                          onClick={() => setSent(false)}
                          className="text-[10px] text-zinc-300 hover:text-white inline-flex items-center gap-1 underline cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Novo
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Notification floating pill */}
                  <div className="p-2 rounded-xl bg-zinc-950/90 border border-emerald-500/30 text-[10px] text-zinc-300 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span>
                      {sent
                        ? 'Ticket impresso automaticamente na Cozinha Central'
                        : 'Impressão automática pronta na Cozinha'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge Kitchen Connection */}
              <div className="hidden sm:flex absolute -bottom-4 -left-6 z-20 p-3 rounded-2xl glass-panel border border-emerald-500/30 shadow-xl items-center gap-3">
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
