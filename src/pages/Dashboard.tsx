import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Plus, ScanLine, Wallet } from 'lucide-react';

const COLORS = ['#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

const expensesData = [
  { name: 'Moradia', value: 1200 },
  { name: 'Alimentação', value: 800 },
  { name: 'Transporte', value: 400 },
  { name: 'Lazer', value: 300 },
  { name: 'Saúde', value: 200 },
];

const trendData = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Fev', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 },
  { name: 'Abr', income: 2780, expense: 3908 },
  { name: 'Mai', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
];

const candlestickData = [
  { day: '01', open: 100, close: 120, high: 130, low: 90 },
  { day: '02', open: 120, close: 105, high: 125, low: 100 },
  { day: '03', open: 105, close: 140, high: 150, low: 100 },
  { day: '04', open: 140, close: 135, high: 145, low: 120 },
  { day: '05', open: 135, close: 160, high: 170, low: 130 },
];

const CustomCandlestick = (props: any) => {
  const { x, y, width, height, open, close } = props;
  const isPositive = close > open;
  const color = isPositive ? '#10b981' : '#ef4444';

  // const yTop = Math.min(y + height, y);
  // const yBottom = Math.max(y + height, y);

  // Calculate relative positions for high/low wick
  // Note: High value has lower Y coordinate in SVG space
  // const wickTop = y - ((high - Math.max(open, close)) / (high - low)) * height;
  // const wickBottom = yBottom + ((Math.min(open, close) - low) / (high - low)) * height;

  // Simplified wick rendering to prevent errors
  return (
    <g>
      <line
        x1={x + width / 2}
        y1={y - 10}
        x2={x + width / 2}
        y2={y + height + 10}
        stroke={color}
        strokeWidth={2}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={Math.max(Math.abs(height), 2)}
        fill={color}
      />
    </g>
  );
};

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Olá, João</h1>
          <p className="text-gray-400">Aqui está o seu resumo financeiro</p>
        </div>
        <div className="w-10 h-10 bg-dark-surface rounded-full flex items-center justify-center border border-dark-border">
          <Wallet className="w-5 h-5 text-primary" />
        </div>
      </header>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border shadow-lg relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-gray-400 text-sm mb-1">Saldo Total</p>
          <h2 className="text-3xl font-bold">R$ 15.420,00</h2>
        </div>

        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border flex flex-col justify-between">
          <div className="flex items-center gap-2 text-accent">
            <div className="p-2 bg-accent/10 rounded-lg">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">Receitas</span>
          </div>
          <h3 className="text-2xl font-bold mt-2">R$ 5.240,00</h3>
        </div>

        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border flex flex-col justify-between">
          <div className="flex items-center gap-2 text-red-500">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <ArrowDownRight className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">Despesas</span>
          </div>
          <h3 className="text-2xl font-bold mt-2">R$ 2.900,00</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Expenses Pie Chart */}
        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border shadow-lg flex flex-col">
          <h3 className="text-lg font-bold mb-6">Gastos por Categoria</h3>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%" minHeight={250}>
              <PieChart>
                <Pie
                  data={expensesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive={false}
                >
                  {expensesData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #2a2a35', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 mt-6 justify-center">
            {expensesData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-sm text-gray-400">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Income vs Expense Line Chart */}
        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border shadow-lg flex flex-col">
          <h3 className="text-lg font-bold mb-6">Receitas vs Despesas</h3>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%" minHeight={250}>
              <LineChart data={trendData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#6b7280" axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" axisLine={false} tickLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #2a2a35', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="income" name="Receitas" stroke="#10b981" strokeWidth={3} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="expense" name="Despesas" stroke="#ef4444" strokeWidth={3} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Financial Candlestick Chart */}
        <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border shadow-lg lg:col-span-2">
          <h3 className="text-lg font-bold mb-6">Análise de Mercado</h3>
          <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%" minHeight={300}>
              <BarChart data={candlestickData}>
                <XAxis dataKey="day" stroke="#6b7280" axisLine={false} tickLine={false} />
                <YAxis domain={['auto', 'auto']} stroke="#6b7280" axisLine={false} tickLine={false} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #2a2a35', borderRadius: '8px' }}
                  cursor={{fill: '#2a2a35', opacity: 0.4}}
                />
                <Bar
                  dataKey="close"
                  shape={<CustomCandlestick />}
                  name="Variação"
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-24 md:bottom-8 right-4 md:right-8 flex flex-col gap-4">
        <button className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-hover transition-colors shadow-primary/30 group">
          <ScanLine className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
        <button className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:bg-accent-hover transition-colors shadow-accent/30 group">
          <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
}
