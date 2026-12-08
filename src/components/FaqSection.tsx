import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Preciso comprar celulares ou tablets caros para os garçons?',
    answer:
      'Não. O ComandaVix funciona direto no navegador de qualquer smartphone Android ou iPhone que sua equipe já utiliza, sem necessidade de investir em equipamentos proprietários caros.',
  },
  {
    question: 'Funciona com a impressora térmica que eu já tenho na cozinha?',
    answer:
      'Sim! O sistema é compatível com as principais impressoras térmicas não fiscais de 58mm e 80mm do mercado. Na demonstração, verificamos seu modelo para garantir tudo pronto.',
  },
  {
    question: 'Minha equipe vai ter dificuldade para aprender a usar?',
    answer:
      'De forma alguma. A interface foi desenhada justamente para o ritmo corrido do salão: em poucos minutos qualquer garçom já consegue abrir mesas, lançar pedidos e enviar observações.',
  },
  {
    question: 'Consigo separar pedidos por setores, como cozinha e bar?',
    answer:
      'Sim. Você pode organizar os itens por categoria e direcionar a impressão ou visualização para que bebidas saiam no bar e pratos cheguem direto na cozinha.',
  },
  {
    question: 'Como funciona a implantação e o suporte?',
    answer:
      'Ajudamos você a configurar seu cardápio, mesas e impressora desde o início, com atendimento rápido e humano direto pelo WhatsApp sempre que precisar.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 relative bg-zinc-950/60 border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Dúvidas frequentes</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Perguntas comuns antes de começar
          </h2>
          <p className="text-base text-zinc-400">
            Tudo o que você precisa saber sobre a implantação do ComandaVix no seu estabelecimento.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'bg-zinc-900/90 border-emerald-500/35 shadow-lg shadow-emerald-500/5'
                    : 'bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base font-semibold text-white">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-zinc-300 leading-relaxed animate-fadeIn">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
