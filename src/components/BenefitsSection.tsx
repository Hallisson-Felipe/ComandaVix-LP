import React from 'react';
import { Zap, CheckCircle2, ShieldCheck, Leaf, Smile, Network } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: "Mais agilidade no atendimento",
    description: "Reduza o tempo de espera do cliente. O pedido chega na cozinha antes mesmo do garçom sair do lado da mesa.",
  },
  {
    icon: CheckCircle2,
    title: "Organização impecável dos pedidos",
    description: "Padronização visual das informações: mesas, horários e itens discriminados com total clareza.",
  },
  {
    icon: ShieldCheck,
    title: "Redução de erros de comunicação",
    description: "Elimine letras ilegíveis, observações esquecidas e retrabalho na cozinha com tickets impressos padronizados.",
  },
  {
    icon: Leaf,
    title: "Menos dependência de papel",
    description: "Acabe com bloquinhos rasgados e pilhas desnecessárias de papel no salão, modernizando sua marca.",
  },
  {
    icon: Smile,
    title: "Facilidade de utilização",
    description: "Interface intuitiva pensada para ser operada por qualquer membro da equipe, com aprendizado rápido.",
  },
  {
    icon: Network,
    title: "Comunicação fluida salão e cozinha",
    description: "Conexão direta que mantém a equipe focada em atender bem e cozinhar, sem correria ou atritos.",
  },
];

export const BenefitsSection: React.FC = () => {
  return (
    <section id="beneficios" className="py-24 relative bg-zinc-950/70 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Vantagens competitivas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Por que escolher o ComandaVix?
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Mais que um sistema de comandas: uma ferramenta estratégica para otimizar sua operação e elevar a satisfação dos clientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-7 border border-zinc-800/80 bg-zinc-900/40 relative flex flex-col group hover:border-emerald-500/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-200">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  {benefit.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
