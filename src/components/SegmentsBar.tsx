import React from 'react';
import { Utensils, Beer, Pizza, Flame, Coffee, Sandwich } from 'lucide-react';

const segments = [
  { icon: Utensils, label: 'Restaurantes' },
  { icon: Beer, label: 'Bares & Pubs' },
  { icon: Sandwich, label: 'Hamburguerias' },
  { icon: Pizza, label: 'Pizzarias' },
  { icon: Flame, label: 'Espetarias & Choperias' },
  { icon: Coffee, label: 'Cafeterias & Bistrôs' },
];

export const SegmentsBar: React.FC = () => {
  return (
    <section aria-label="Segmentos atendidos" className="py-8 border-y border-zinc-900/90 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 shrink-0">
            Feito para o ritmo de:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {segments.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/80 border border-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:border-emerald-500/35 hover:text-emerald-300 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{seg.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
