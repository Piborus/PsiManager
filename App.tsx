import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { PatientList } from './pages/PatientList';
import { PatientForm } from './pages/PatientForm';
import { PatientDetails } from './pages/PatientDetails';
import { Financial } from './pages/Financial';
import { Agenda } from './pages/Agenda';
import { AnamneseForm } from './pages/AnamneseForm';
import { Spinner, Avatar, Logo } from './components/UI';
import { LayoutDashboard, Users, Wallet, LogOut, Settings, Activity, Moon, Sun, Calendar } from 'lucide-react';

const queryClient = new QueryClient();

// --- Auth Guard ---
const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="h-screen w-screen bg-brand-surface dark:bg-brand-night flex items-center justify-center"><Spinner size="lg" /></div>;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

// --- Layout Component ---
const Layout: React.FC<{ children?: React.ReactNode }> = () => {
  const location = useLocation();
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Agenda', path: '/agenda', icon: <Activity size={20} /> },
    { label: 'Pacientes', path: '/pacientes', icon: <Users size={20} /> },
    { label: 'Carteira', path: '/carteira', icon: <Wallet size={20} /> },
    { label: 'Configurações', path: '/configuracoes', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-brand-surface dark:bg-brand-night overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-brand-night text-slate-300 flex-shrink-0 hidden md:flex flex-col shadow-2xl z-20 overflow-y-auto">
        <div className="p-6 flex items-center gap-3 border-b border-brand-deep">
          <Logo size={32} />
          <h1 className="text-lg font-bold tracking-tight text-white">Intuitivo <span className="text-brand-blue font-light">Psi</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <div className="flex items-center justify-between mb-2 mt-2 px-4">
             <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Menu Principal</p>
             <button 
                onClick={toggleTheme} 
                className="p-1.5 rounded-md text-slate-400 hover:bg-slate-800 hover:text-white hover:ring-2 hover:ring-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500" 
                title="Alternar Modo Noturno"
             >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
             </button>
          </div>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-brand-deep text-white shadow-lg'
                    : 'hover:bg-brand-deep/50 hover:text-white'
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
        
        <div className="p-4 border-t border-brand-deep bg-brand-night">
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
      <main className="flex-1 overflow-auto relative bg-brand-surface dark:bg-brand-night">
        {/* Top Header Mobile/Desktop */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-brand-night/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 py-4 flex items-center justify-between md:hidden">
            <div className="flex items-center gap-2">
              <Logo size={24} />
              <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">Intuitivo Psi</h1>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button 
                onClick={logout}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 hover:ring-2 hover:ring-red-200 dark:hover:ring-red-800 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <LogOut size={20} />
              </button>
            </div>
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
      <ThemeProvider>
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
                  <Route path="/pacientes/:id/anamnese" element={<AnamneseForm />} />
                  <Route path="/carteira" element={<Financial />} />
                  <Route path="/agenda" element={<Agenda />} />
                </Route>
              </Route>
            </Routes>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;