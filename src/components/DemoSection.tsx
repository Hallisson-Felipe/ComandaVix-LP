import React from 'react';
import { Smartphone, Printer, PlayCircle, Eye, Sparkles } from 'lucide-react';


export const DemoSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Demonstração visual
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Interface simples, pensada para quem opera na correria
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Criado para garantir curva de aprendizado zero: rápido para o garçom no smartphone e claro para a cozinha na impressão.
          </p>
        </div>

        {/* Demo Cards Grid (Placeholder elegante para futuras fotos/vídeos reais do sistema) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: App Mobile */}
          <div className="glass-card rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between group">
            <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700/60 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                <Smartphone className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                Visualização do Garçom
              </span>
              <p className="text-xs text-zinc-400 max-w-xs">
                Seleção de mesas, cardápio por categorias e envio rápido em 1 toque.
              </p>
              
              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-zinc-950/80 px-3 py-1.5 rounded-full border border-emerald-500/30">
                  <Eye className="w-3.5 h-3.5" />
                  Preview do Sistema
                </span>
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-base font-bold text-white">App Mobile Responsivo</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Compatível com qualquer smartphone Android ou iPhone com navegador.
              </p>
            </div>
          </div>

          {/* Card 2: Impressão Térmica */}
          <div className="glass-card rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between group">
            <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700/60 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                <Printer className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                Impressão de Cozinha
              </span>
              <p className="text-xs text-zinc-400 max-w-xs">
                Ticket térmico nítido com cabeçalho de mesa, itens e observações em destaque.
              </p>

              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-zinc-950/80 px-3 py-1.5 rounded-full border border-emerald-500/30">
                  <Eye className="w-3.5 h-3.5" />
                  Preview do Sistema
                </span>
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-base font-bold text-white">Integração com Impressoras Térmicas</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Padronização do bilhete para cozinhas, bares ou estações de preparo.
              </p>
            </div>
          </div>

          {/* Card 3: Demonstração Interativa */}
          <div className="glass-card rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between group sm:col-span-2 lg:col-span-1">
            <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700/60 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                <PlayCircle className="w-7 h-7" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                Demonstração Guiada
              </span>
              <p className="text-xs text-zinc-400 max-w-xs">
                Veja o ComandaVix funcionando ao vivo no seu próprio estabelecimento.
              </p>

              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-zinc-950/80 px-3 py-1.5 rounded-full border border-emerald-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Agendar pelo WhatsApp
                </span>
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-base font-bold text-white">Tour Personalizado</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Agende uma demonstração prática sem compromisso para tirar dúvidas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
