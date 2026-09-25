import React from 'react';
import { FileX, AlertTriangle, MessageSquareOff, Clock, LayoutList } from 'lucide-react';

const problems = [
  {
    icon: FileX,
    title: "Comandas de papel perdidas",
    description: "Folhas que caem no chão, molham na pia ou somem no pico do movimento, gerando retrabalho e estresse.",
  },
  {
    icon: AlertTriangle,
    title: "Pedidos anotados incorretamente",
    description: "Letra ilegível no bloquinho e observações esquecidas que resultam em pratos devolvidos e desperdício.",
  },
  {
    icon: MessageSquareOff,
    title: "Falhas de comunicação",
    description: "O garçom precisa ir e voltar à cozinha a todo momento para explicar alterações ou verificar pedidos.",
  },
  {
    icon: Clock,
    title: "Demora no atendimento",
    description: "Tempo precioso perdido no deslocamento entre as mesas e o balcão antes mesmo da produção começar.",
  },
  {
    icon: LayoutList,
    title: "Dificuldade de organização",
    description: "Falta de padrão na ordem de preparo dos pedidos e acúmulo de comandas desorganizadas nos trilhos.",
  },
];

export const ProblemsSection: React.FC = () => {
  return (
    <section className="py-20 relative bg-zinc-950/60 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
            Dores do dia a dia
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Reconhece esses gargalos no seu estabelecimento?
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Métodos manuais e comandas físicas diminuem a produtividade da sua equipe e frustram seus clientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 relative group hover:border-rose-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-5 group-hover:scale-105 transition-transform duration-200">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}

          {/* Solution Highlight Card */}
          <div className="glass-card p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/10 relative flex flex-col justify-center text-left sm:col-span-2 lg:col-span-1">
            <div className="text-emerald-400 font-semibold text-xs tracking-wider uppercase mb-1">
              A Solução ComandaVix
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Transforme a operação do seu salão
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">
              Elimine o papel, reduza em até 100% os ruídos de comunicação e ganhe velocidade real do pedido à entrega.
            </p>
            <a
              href="#como-funciona"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 group"
            >
              Veja como funciona na prática
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
