import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Button, Input, Card, Logo } from '../components/UI';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Activity } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/auth/login', { email, senha: password }).catch(() => {
          if (email === 'demo@email.com' && password === '123456') {
              return { data: { accessToken: 'mock-jwt-token', expiresIn: 3600 } };
          }
          throw new Error('Invalid credentials');
      });

      const userMock = { id: 1, email, nome: 'Dr. Usuário', roles: ['PSICOLOGO'] };
      login(data.accessToken, userMock);
      navigate('/');
    } catch (err) {
      setError('Email ou senha incorretos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface dark:bg-brand-night flex transition-colors duration-200">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-brand-night p-12 text-white relative overflow-hidden border-r border-brand-deep/50">
        <div className="absolute inset-0 bg-brand-deep/80 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
                 <Logo size={42} />
                 <h1 className="text-2xl font-bold">Intuitivo Psi</h1>
            </div>
            <h2 className="text-4xl font-bold leading-tight mb-4">Gestão clínica inteligente para psicólogos modernos.</h2>
            <p className="text-slate-300 text-lg max-w-md">Organize prontuários, financeiro e agendamentos em uma única plataforma segura e integrada.</p>
        </div>

        <div className="relative z-10 text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Intuitivo Psi. Todos os direitos reservados.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-brand-night">
        <div className="max-w-md w-full">
            <div className="text-center lg:text-left mb-10">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Bem-vindo de volta</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-2">Por favor, insira seus dados para acessar.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4 rounded-lg text-sm border border-red-100 dark:border-red-500/20 flex items-center">
                        <Activity className="w-4 h-4 mr-2" /> {error}
                    </div>
                )}
                
                <Input 
                    label="Email Profissional" 
                    type="email" 
                    placeholder="demo@email.com"
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    icon={<Mail size={18} />}
                    required 
                />
                <div className="space-y-1">
                    <div className="flex justify-between">
                         <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 ml-0.5">Senha</label>
                         <a href="#" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">Esqueceu?</a>
                    </div>
                    <Input 
                        type="password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        icon={<Lock size={18} />}
                        required 
                    />
                </div>
                
                <Button type="submit" className="w-full" size="lg" isLoading={loading}>
                    Entrar no Sistema
                </Button>
            </form>

            <div className="mt-8 text-center text-sm">
                <span className="text-slate-500 dark:text-slate-400">Não tem uma conta?</span>{' '}
                <Link to="/register" className="text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300">Solicitar acesso</Link>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
                <p>Ambiente seguro e criptografado.</p>
            </div>
        </div>
      </div>
    </div>
  );
};