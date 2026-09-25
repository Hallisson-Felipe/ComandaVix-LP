import React from 'react';
import { Smartphone, Send, Printer, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: "01",
    icon: Smartphone,
    title: "O garçom registra o pedido pelo celular",
    description: "Com interface rápida e intuitiva, o garçom escolhe os itens, adiciona observações personalizadas e confirma a mesa em poucos toques.",
    badge: "No Salão",
  },
  {
    step: "02",
    icon: Send,
    title: "O pedido é enviado instantaneamente",
    description: "Sem precisar caminhar até a cozinha ou balcão, os dados são transmitidos de forma segura e instantânea pela rede.",
    badge: "Em Nuvem",
  },
  {
    step: "03",
    icon: Printer,
    title: "A comanda é impressa automaticamente",
    description: "A impressora térmica na cozinha emite o ticket padronizado com itens, mesa e observações organizadas para o preparo imediato.",
    badge: "Na Cozinha",
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-24 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Fluxo simplificado
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Como funciona o ComandaVix?
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Três etapas integradas para transformar o atendimento do seu estabelecimento em uma operação rápida e sem erros.
          </p>
        </div>

        {/* Step Cards with Visual Progression */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-emerald-500/40 via-emerald-400/20 to-emerald-500/40 -translate-y-12 -z-0" />

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-3xl p-8 border border-zinc-800 bg-zinc-900/60 relative flex flex-col justify-between group hover:border-emerald-500/40 transition-all duration-300"
              >
                <div>
                  {/* Top Row: Step Number & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-emerald-400/30 group-hover:text-emerald-400 transition-colors">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      {item.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-105 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all duration-200">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom detail */}
                <div className="mt-8 pt-4 border-t border-zinc-800/60 flex items-center gap-2 text-xs font-medium text-emerald-400/90">
                  <span>Passo {index + 1} de 3</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
