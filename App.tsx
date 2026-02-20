import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { PatientList } from './pages/PatientList';
import { PatientForm } from './pages/PatientForm';
import { PatientDetails } from './pages/PatientDetails';
import { Financial } from './pages/Financial';
import { Spinner, Avatar } from './components/UI';
import { LayoutDashboard, Users, Wallet, LogOut, Settings, Activity } from 'lucide-react';

const queryClient = new QueryClient();

// --- Auth Guard ---
const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="h-screen w-screen bg-slate-50 flex items-center justify-center"><Spinner size="lg" /></div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

// --- Layout Component ---
const Layout: React.FC<{ children?: React.ReactNode }> = () => {
  const location = useLocation();
  const { logout, user } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Pacientes', path: '/pacientes', icon: <Users size={20} /> },
    { label: 'Carteira', path: '/carteira', icon: <Wallet size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-surface-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col shadow-2xl z-20">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/50">
          <div className="h-8 w-8 bg-primary-500 rounded-lg flex items-center justify-center text-white">
            <Activity size={20} strokeWidth={3} />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white">PsiManager <span className="text-primary-400 font-light">Pro</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-2">Menu Principal</p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}>
                  {item.icon}
                </span>
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/80" />}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-800/50 bg-slate-900/50">
           <div className="flex items-center gap-3 mb-4 px-2">
              <Avatar name={user?.nome || 'User'} size="md" />
              <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user?.nome}</p>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
           </div>
           <button 
             onClick={logout} 
             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
           >
             <LogOut size={16} />
             <span>Sair do Sistema</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        {/* Top Header Mobile/Desktop */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center justify-between md:hidden">
            <h1 className="text-lg font-bold text-slate-800">PsiManager Pro</h1>
            <button onClick={logout}><LogOut size={20} className="text-slate-500" /></button>
        </header>

        <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/pacientes" element={<PatientList />} />
                <Route path="/pacientes/novo" element={<PatientForm />} />
                <Route path="/pacientes/editar/:id" element={<PatientForm />} />
                <Route path="/pacientes/:id" element={<PatientDetails />} />
                <Route path="/carteira" element={<Financial />} />
              </Route>
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;