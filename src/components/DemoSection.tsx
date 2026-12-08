import React, { useState } from 'react';
import {
  Smartphone,
  Printer,
  Send,
  Plus,
  Minus,
  CheckCircle2,
  LayoutGrid,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/site';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  defaultNote?: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'smash', name: 'Smash Duplo Bacon', category: 'Lanches', price: 36, defaultNote: 'Sem cebola' },
  { id: 'batata', name: 'Batata Rústica Cheddar', category: 'Porções', price: 28 },
  { id: 'chopp', name: 'Chopp Artesanal 500ml', category: 'Bebidas', price: 16, defaultNote: 'Bem gelado' },
  { id: 'suco', name: 'Suco Natural Laranja', category: 'Bebidas', price: 10, defaultNote: 'Com gelo' },
];

const TABLES = ['Mesa 04', 'Mesa 08', 'Mesa 12'];

const FLOOR_TABLES = [
  { number: '01', status: 'livre', label: 'Livre', total: null },
  { number: '02', status: 'ocupada', label: 'Em atendimento', total: 'R$ 142,00' },
  { number: '03', status: 'conta', label: 'Conta pedida', total: 'R$ 89,50' },
  { number: '04', status: 'ocupada', label: 'Em atendimento', total: 'R$ 64,00' },
  { number: '05', status: 'livre', label: 'Livre', total: null },
  { number: '06', status: 'ocupada', label: 'Preparando', total: 'R$ 218,00' },
] as const;

export const DemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pedido' | 'salao'>('pedido');
  const [selectedTable, setSelectedTable] = useState('Mesa 08');
  const [cart, setCart] = useState<Record<string, number>>({
    smash: 2,
    batata: 1,
    chopp: 2,
  });
  const [note, setNote] = useState('Sem cebola, ponto bem passado');
  const [printedCount, setPrintedCount] = useState(1042);
  const [justPrinted, setJustPrinted] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setJustPrinted(false);
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: Math.min(9, next) };
    });
  };

  const activeItems = MENU_ITEMS.filter((item) => (cart[item.id] || 0) > 0);
  const total = activeItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);

  const handlePrint = () => {
    if (activeItems.length === 0) return;
    setPrintedCount((c) => c + 1);
    setJustPrinted(true);
  };

  return (
    <section id="demonstracao" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
            Prévia interativa do sistema
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Veja na prática como o pedido sai do celular direto para a cozinha
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Experimente abaixo: adicione itens como um garçom e veja a comanda térmica sendo gerada instantaneamente.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-lg">
            <button
              type="button"
              onClick={() => setActiveTab('pedido')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'pedido'
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Pedido + Impressão Térmica</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('salao')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'salao'
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Controle de Mesas</span>
            </button>
          </div>
        </div>

        {activeTab === 'pedido' ? (
          <div className="grid lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
            {/* Left: Interactive Waiter App */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-7 border border-zinc-800/90">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">App do Garçom</h3>
                    <p className="text-xs text-zinc-400">Selecione a mesa e monte o pedido</p>
                  </div>
                </div>

                {/* Table Selector */}
                <div className="flex items-center gap-1.5 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800">
                  {TABLES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setSelectedTable(t);
                        setJustPrinted(false);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        selectedTable === t
                          ? 'bg-emerald-500 text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Items */}
              <div className="space-y-2.5 mb-5">
                {MENU_ITEMS.map((item) => {
                  const qty = cart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        qty > 0
                          ? 'bg-zinc-800/70 border-emerald-500/30'
                          : 'bg-zinc-900/50 border-zinc-800/80'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white truncate">{item.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700/60 shrink-0">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-xs text-emerald-400 font-medium mt-0.5">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Remover ${item.name}`}
                          className="w-8 h-8 rounded-xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-35 text-zinc-200 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-white">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Adicionar ${item.name}`}
                          className="w-8 h-8 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/30 text-emerald-300 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Observation quick chips */}
              <div className="mb-5">
                <label htmlFor="demo-note" className="block text-xs font-semibold text-zinc-400 mb-1.5">
                  Observação para a cozinha
                </label>
                <input
                  id="demo-note"
                  type="text"
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    setJustPrinted(false);
                  }}
                  placeholder="Ex: Sem cebola, ponto da carne..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60"
                />
              </div>

              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-zinc-800">
                <div className="text-left w-full sm:w-auto">
                  <span className="text-xs text-zinc-400 block">Total do pedido</span>
                  <span className="text-xl font-extrabold text-white">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handlePrint}
                  disabled={activeItems.length === 0}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 fill-current" />
                  <span>Enviar e Imprimir na Cozinha</span>
                </button>
              </div>
            </div>

            {/* Right: Live Thermal Ticket Preview */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[340px]">
                {/* Printer status header */}
                <div className="flex items-center justify-between px-4 py-2.5 mb-3 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Printer className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-semibold text-white">Impressora Cozinha (80mm)</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </span>
                </div>

                {/* Realistic Thermal Paper Receipt */}
                <div className="drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]">
                  <div className="h-3 w-full ticket-serrated-top" />
                  <div className="bg-[#f8f6f0] text-zinc-900 px-6 py-5 font-mono-ticket text-xs leading-relaxed">
                    <div className="text-center border-b border-dashed border-zinc-400 pb-3 mb-3">
                      <div className="text-sm font-bold tracking-tight uppercase">COMANDAVIX • COZINHA</div>
                      <div className="text-[11px] text-zinc-600">PEDIDO #{printedCount}</div>
                    </div>

                    <div className="flex justify-between font-bold text-xs mb-1">
                      <span>{selectedTable.toUpperCase()}</span>
                      <span>GARÇOM: LUCAS</span>
                    </div>
                    <div className="text-[11px] text-zinc-600 border-b border-dashed border-zinc-400 pb-2.5 mb-3">
                      HORA: 20:42 • SALÃO PRINCIPAL
                    </div>

                    <div className="space-y-2 border-b border-dashed border-zinc-400 pb-3 mb-3">
                      {activeItems.length > 0 ? (
                        activeItems.map((item) => (
                          <div key={item.id} className="flex justify-between gap-2 font-medium">
                            <span>
                              {cart[item.id]}x {item.name.toUpperCase()}
                            </span>
                            <span className="shrink-0">
                              R${(item.price * cart[item.id]).toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-zinc-500 py-2">Nenhum item selecionado</div>
                      )}
                    </div>

                    {note.trim() && (
                      <div className="bg-zinc-900 text-white px-2.5 py-2 rounded text-[11px] font-bold mb-3">
                        OBS: {note.toUpperCase()}
                      </div>
                    )}

                    <div className="flex justify-between text-sm font-bold pt-1">
                      <span>TOTAL</span>
                      <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>
                  <div className="h-3 w-full ticket-serrated-bottom" />
                </div>

                {/* Print Confirmation Banner */}
                {justPrinted && (
                  <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-medium flex items-center justify-center gap-2 animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Comanda #{printedCount} impressa com sucesso!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Floor / Tables Management Preview */
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-8 border border-zinc-800/90 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-zinc-800">
              <div>
                <h3 className="text-lg font-bold text-white">Mapa do Salão em Tempo Real</h3>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Acompanhe mesas livres, em atendimento e contas solicitadas em uma única tela.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-zinc-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" /> Livre
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Ocupada
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Conta pedida
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {FLOOR_TABLES.map((table) => {
                const styles =
                  table.status === 'ocupada'
                    ? 'border-emerald-500/35 bg-emerald-500/10'
                    : table.status === 'conta'
                      ? 'border-amber-500/40 bg-amber-500/10'
                      : 'border-zinc-800 bg-zinc-900/60';
                const badgeColor =
                  table.status === 'ocupada'
                    ? 'text-emerald-400'
                    : table.status === 'conta'
                      ? 'text-amber-400'
                      : 'text-zinc-400';

                return (
                  <div key={table.number} className={`p-4 rounded-2xl border ${styles} transition-all`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base font-extrabold text-white">Mesa {table.number}</span>
                      <span className={`text-[11px] font-semibold ${badgeColor}`}>{table.label}</span>
                    </div>
                    <div className="text-sm font-bold text-zinc-200">
                      {table.total ? table.total : 'Disponível'}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Quer ver o sistema completo funcionando com o cardápio do seu restaurante?</span>
              </div>
              <a
                href={getWhatsAppUrl("Olá! Testei a prévia no site e gostaria de ver uma demonstração completa do ComandaVix.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition-all shrink-0"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Agendar tour ao vivo</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
