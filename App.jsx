import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddTransaction from './pages/AddTransaction';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';

export default function App() {
  const { user } = useApp();
  const guest = (page) => (user ? <Navigate to="/" replace /> : page);
  return (
    <Routes>
      <Route path="/login" element={guest(<Login />)} />
      <Route path="/signup" element={guest(<Signup />)} />
      <Route element={user ? <Layout /> : <Navigate to="/login" replace />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-expense" element={<AddTransaction type="expense" />} />
        <Route path="/add-income" element={<AddTransaction type="income" />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
