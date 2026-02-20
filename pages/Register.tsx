import React, { useState } from 'react';
import { Button, Input, Card } from '../components/UI';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({ nome: '', email: '', senha: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth', formData);
      alert('Cadastro realizado! Faça login.');
      navigate('/login');
    } catch (error) {
      alert('Erro ao cadastrar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-medium text-center mb-4">Criar nova conta</h2>
            <Input label="Nome Completo" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} required />
            <Input label="Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <Input label="Senha" type="password" value={formData.senha} onChange={e => setFormData({...formData, senha: e.target.value})} required />
            <Button type="submit" className="w-full" isLoading={loading}>Cadastrar</Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Já possui conta? <Link to="/login" className="text-primary-600">Entrar</Link>
          </div>
        </Card>
      </div>
    </div>
  );
};