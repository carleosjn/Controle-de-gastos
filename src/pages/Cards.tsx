import { CreditCard, Bot, Zap, TrendingUp, AlertCircle, Plus } from 'lucide-react';

export default function Cards() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Meus Cartões</h1>
          <p className="text-gray-400">Gerencie seus cartões de crédito e débito</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors font-medium text-sm">
          <Plus className="w-4 h-4" />
          <span>Novo Cartão</span>
        </button>
      </header>

      {/* Credit Cards Carousel (Horizontal scroll on mobile) */}
      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x">
        {/* Nubank Card Mock */}
        <div className="min-w-[320px] h-[200px] rounded-2xl bg-gradient-to-br from-purple-600 to-purple-900 p-6 flex flex-col justify-between shadow-xl shadow-purple-900/20 snap-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <div className="flex justify-between items-start z-10">
            <CreditCard className="w-8 h-8 text-white/80" />
            <span className="font-bold text-white tracking-widest text-lg">NU</span>
          </div>
          <div className="space-y-4 z-10">
            <p className="font-mono text-xl tracking-[0.2em] text-white/90">**** **** **** 1234</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Titular</p>
                <p className="font-medium text-white tracking-wide">JOÃO DA SILVA</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Validade</p>
                <p className="font-medium text-white">12/28</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inter Card Mock */}
        <div className="min-w-[320px] h-[200px] rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 p-6 flex flex-col justify-between shadow-xl shadow-orange-700/20 snap-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <div className="flex justify-between items-start z-10">
            <CreditCard className="w-8 h-8 text-white/80" />
            <span className="font-bold text-white tracking-widest text-lg">INTER</span>
          </div>
          <div className="space-y-4 z-10">
            <p className="font-mono text-xl tracking-[0.2em] text-white/90">**** **** **** 9876</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Titular</p>
                <p className="font-medium text-white tracking-wide">JOÃO DA SILVA</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/60 uppercase tracking-wider mb-1">Validade</p>
                <p className="font-medium text-white">05/26</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold">Insights Inteligentes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Gastos Recorrentes</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Identifiquei que você paga R$ 59,90 de Netflix todo dia 15. Quer que eu adicione ao seu orçamento fixo?
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/10 rounded-xl text-red-500 group-hover:scale-110 transition-transform">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Fatura Próxima</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Sua fatura do Nubank fecha em 3 dias. O valor atual é de R$ 1.250,00. Evite novas compras para não estourar o limite de R$ 1.500,00.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group cursor-pointer md:col-span-2 lg:col-span-1">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Sugestão de Categoria</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Notei 3 compras recentes no "Mercado Livre". A maioria dos usuários categoriza como "Lazer" ou "Essenciais". Como prefere classificar?
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
