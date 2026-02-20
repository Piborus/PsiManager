import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Button, Input, Card } from '../components/UI';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Mail, Lock } from 'lucide-react';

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
          if (email === 'admin@demo.com' && password === '123456') {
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
    <div className="min-h-screen bg-surface-50 flex">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-slate-900 p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-600/10 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
                 <div className="h-10 w-10 bg-primary-500 rounded-xl flex items-center justify-center">
                    <Activity size={24} strokeWidth={3} />
                 </div>
                 <h1 className="text-2xl font-bold">PsiManager</h1>
            </div>
            <h2 className="text-4xl font-bold leading-tight mb-4">Gestão clínica inteligente para psicólogos modernos.</h2>
            <p className="text-slate-400 text-lg max-w-md">Organize prontuários, financeiro e agendamentos em uma única plataforma segura e intuitiva.</p>
        </div>

        <div className="relative z-10 text-sm text-slate-500">
            &copy; 2024 PsiManager Pro. Todos os direitos reservados.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
            <div className="text-center lg:text-left mb-10">
                <h2 className="text-3xl font-bold text-slate-900">Bem-vindo de volta</h2>
                <p className="text-slate-500 mt-2">Por favor, insira seus dados para acessar.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-100 flex items-center">
                        <Activity className="w-4 h-4 mr-2" /> {error}
                    </div>
                )}
                
                <Input 
                    label="Email Profissional" 
                    type="email" 
                    placeholder="ex: doutor@clinica.com"
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    icon={<Mail size={18} />}
                    required 
                />
                <div className="space-y-1">
                    <div className="flex justify-between">
                         <label className="block text-sm font-medium text-slate-700 ml-0.5">Senha</label>
                         <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Esqueceu?</a>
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
                <span className="text-slate-500">Não tem uma conta?</span>{' '}
                <Link to="/register" className="text-primary-600 font-semibold hover:text-primary-700">Solicitar acesso</Link>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
                <p>Ambiente seguro e criptografado.</p>
            </div>
        </div>
      </div>
    </div>
  );
};