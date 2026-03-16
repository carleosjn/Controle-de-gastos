import { AlertTriangle } from 'lucide-react';

const MOCK_BUDGETS = [
  { id: '1', category: 'Essenciais', spent: 1800, limit: 2000, color: 'bg-primary' },
  { id: '2', category: 'Transporte', spent: 450, limit: 500, color: 'bg-accent' },
  { id: '3', category: 'Lazer', spent: 600, limit: 400, color: 'bg-red-500', overBudget: true },
  { id: '4', category: 'Saúde', spent: 150, limit: 300, color: 'bg-blue-500' },
];

export default function Budgets() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-24">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Orçamentos</h1>
        <p className="text-gray-400">Controle seus limites de gastos por categoria</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_BUDGETS.map((budget) => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);

          return (
            <div key={budget.id} className="bg-dark-surface p-6 rounded-2xl border border-dark-border shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{budget.category}</h3>
                  <p className="text-sm text-gray-400 mt-1">
                    R$ {budget.spent.toFixed(2)} de R$ {budget.limit.toFixed(2)}
                  </p>
                </div>
                {budget.overBudget && (
                  <div className="bg-red-500/10 text-red-500 p-2 rounded-lg flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-medium">Excedido</span>
                  </div>
                )}
              </div>

              <div className="h-3 w-full bg-dark-bg rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${budget.color} transition-all duration-1000`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="mt-4 text-xs text-gray-500 flex justify-between">
                <span>0%</span>
                <span>{percentage.toFixed(0)}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
