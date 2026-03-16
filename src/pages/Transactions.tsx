import { useState } from 'react';
import { Filter, Search, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';
import { format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const MOCK_TRANSACTIONS = [
  { id: '1', title: 'Salário', amount: 5000, type: 'income', category: 'Trabalho', date: new Date() },
  { id: '2', title: 'Mercado', amount: 450.50, type: 'expense', category: 'Essenciais', date: subDays(new Date(), 1) },
  { id: '3', title: 'Uber', amount: 35.00, type: 'expense', category: 'Transporte', date: subDays(new Date(), 2) },
  { id: '4', title: 'Farmácia', amount: 120.00, type: 'expense', category: 'Saúde', date: subDays(new Date(), 3) },
  { id: '5', title: 'Internet', amount: 100.00, type: 'expense', category: 'Essenciais', date: subDays(new Date(), 4) },
];

export default function Transactions() {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filtered = MOCK_TRANSACTIONS.filter(t => filter === 'all' || t.type === filter);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Transações</h1>
          <p className="text-gray-400">Gerencie suas receitas e despesas</p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full bg-dark-surface border border-dark-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <button className="p-2.5 bg-dark-surface border border-dark-border rounded-xl hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </header>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setFilter('all')}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
            filter === 'all' ? "bg-primary text-white" : "bg-dark-surface text-gray-400 hover:text-white"
          )}
        >
          Todas
        </button>
        <button
          onClick={() => setFilter('income')}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
            filter === 'income' ? "bg-accent text-white" : "bg-dark-surface text-gray-400 hover:text-white"
          )}
        >
          Receitas
        </button>
        <button
          onClick={() => setFilter('expense')}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
            filter === 'expense' ? "bg-red-500 text-white" : "bg-dark-surface text-gray-400 hover:text-white"
          )}
        >
          Despesas
        </button>
      </div>

      <div className="bg-dark-surface rounded-2xl border border-dark-border overflow-hidden">
        <div className="divide-y divide-dark-border">
          {filtered.map((transaction) => (
            <div key={transaction.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                  transaction.type === 'income' ? "bg-accent/10 text-accent" : "bg-red-500/10 text-red-500"
                )}>
                  {transaction.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-medium text-gray-100">{transaction.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <span className="px-2 py-0.5 rounded-full bg-dark-bg border border-dark-border">
                      {transaction.category}
                    </span>
                    <span>•</span>
                    <span>{format(transaction.date, "dd 'de' MMM", { locale: ptBR })}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={cn(
                  "font-semibold",
                  transaction.type === 'income' ? "text-accent" : "text-gray-100"
                )}>
                  {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toFixed(2)}
                </span>
                <button className="text-gray-500 hover:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
