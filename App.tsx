
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PublicDashboard from './pages/PublicDashboard';
import UnitDetail from './pages/UnitDetail';
import ManagementDashboard from './pages/ManagementDashboard';
import OperationsPage from './pages/OperationsPage';
import KnowledgePage from './pages/KnowledgePage';
import PoultryCalculator from './pages/PoultryCalculator';
import Sidebar from './components/Sidebar';
import { ShieldAlert, LogIn, Menu, X } from 'lucide-react';

// Simplified Login Page
const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') { // Mock authentication
      onLogin();
    } else {
      setError('PIN Salah! Gunakan 1234 untuk demo.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100">
        <div className="text-center mb-8">
          <div className="bg-emerald-100 text-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen BUMDes</h1>
          <p className="text-slate-500 text-sm mt-1">Sistem Digital Desa Cibuntu</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">PIN Akses</label>
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-center tracking-widest text-2xl font-bold"
              placeholder="••••"
              maxLength={4}
            />
          </div>
          {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-xs font-medium flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" /> {error}
          </div>}
          <button className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">
            Masuk Sistem
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-6 italic">Hanya petugas terdaftar yang dapat mengakses sistem manajemen.</p>
      </div>
    </div>
  );
};

// Generic Placeholder for other management modules
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
    <div className="p-4 bg-slate-100 rounded-full">
      <Menu className="w-12 h-12 text-slate-400" />
    </div>
    <div>
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      <p className="text-slate-500">Modul ini sedang dalam pengembangan digitalisasi.</p>
    </div>
  </div>
);

// Define ManagementLayoutProps and ManagementLayout
interface ManagementLayoutProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const ManagementLayout: React.FC<ManagementLayoutProps> = ({ children, isAuthenticated, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar onLogout={onLogout} />
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-slate-100 px-4 py-3 flex justify-between items-center z-50">
        <span className="font-bold text-emerald-600">BUMDes Cibuntu</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicDashboard />} />
        <Route path="/unit/:slug" element={<UnitDetail />} />
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/mgmt/dashboard" /> : <LoginPage onLogin={() => setIsAuthenticated(true)} />
        } />

        {/* Protected Management Routes */}
        <Route path="/mgmt/dashboard" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><ManagementDashboard /></ManagementLayout>} />
        <Route path="/mgmt/operations" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><OperationsPage /></ManagementLayout>} />
        <Route path="/mgmt/simulator" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PoultryCalculator /></ManagementLayout>} />
        <Route path="/mgmt/knowledge" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><KnowledgePage /></ManagementLayout>} />
        <Route path="/mgmt/customer" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Customer Support" /></ManagementLayout>} />
        <Route path="/mgmt/hr" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Human Resources" /></ManagementLayout>} />
        <Route path="/mgmt/sales" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Sales & Marketing" /></ManagementLayout>} />
        <Route path="/mgmt/engagement" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Employee Engagement" /></ManagementLayout>} />
        <Route path="/mgmt/finance" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Finance Management" /></ManagementLayout>} />
        <Route path="/mgmt/inventory" element={<ManagementLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}><PlaceholderPage title="Inventory Control" /></ManagementLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
