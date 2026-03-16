import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Jarvis from './pages/Jarvis';
import Budgets from './pages/Budgets';
import Cards from './pages/Cards';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="jarvis" element={<Jarvis />} />
          <Route path="budgets" element={<Budgets />} />
          <Route path="cards" element={<Cards />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
