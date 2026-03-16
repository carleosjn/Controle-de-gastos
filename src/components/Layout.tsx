import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, Bot, PiggyBank, CreditCard } from 'lucide-react';
import { cn } from '../lib/utils';

export function Layout() {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/transactions', icon: Receipt, label: 'Transações' },
    { to: '/jarvis', icon: Bot, label: 'Jarvis', primary: true },
    { to: '/budgets', icon: PiggyBank, label: 'Orçamentos' },
    { to: '/cards', icon: CreditCard, label: 'Cartões' },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0 md:flex-row bg-dark-bg text-white font-sans">
      <main className="flex-1 overflow-y-auto w-full max-w-7xl mx-auto p-4 md:p-8">
        <Outlet />
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-surface border-t border-dark-border z-50 px-2 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors',
                  isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-300',
                  item.primary && 'relative -top-5'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={cn(
                      'flex items-center justify-center rounded-full',
                      item.primary
                        ? 'bg-primary text-white w-14 h-14 shadow-lg shadow-primary/30'
                        : 'w-10 h-10',
                      item.primary && isActive && 'ring-4 ring-dark-bg'
                    )}
                  >
                    <item.icon className={cn(item.primary ? 'w-7 h-7' : 'w-5 h-5')} />
                  </div>
                  {!item.primary && (
                    <span className="text-[10px] font-medium leading-none">{item.label}</span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-dark-surface border-r border-dark-border min-h-screen p-4 order-first">
        <div className="flex items-center gap-3 px-4 py-6 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="font-bold text-lg text-white">A</span>
          </div>
          <span className="font-bold text-xl tracking-wide">Aurelex</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white',
                  item.primary && !isActive && 'text-primary hover:text-primary-hover hover:bg-primary/5'
                )
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  );
}
