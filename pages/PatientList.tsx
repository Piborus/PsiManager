import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { MOCK_PATIENTS } from '../services/mocks';
import { Page, Paciente } from '../types';
import { Button, Input, Card, Spinner, Badge, Avatar } from '../components/UI';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, FileText, Edit2 } from 'lucide-react';

export const PatientList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchPatients = async (pageIdx: number, searchTerm: string) => {
    const params = new URLSearchParams();
    params.append('page', pageIdx.toString());
    params.append('size', '10');
    if (searchTerm) {
      params.append('filterFields', 'nome');
      params.append('filterValues', searchTerm);
    }
    
    try {
        const { data } = await api.get<Page<Paciente>>(`/pacientes?${params.toString()}`);
        return data;
    } catch (e) {
        // Return Mock Data with basic filtering
        const filtered = MOCK_PATIENTS.filter(p => 
            p.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.cpf.includes(searchTerm)
        );
        const pageSize = 10;
        const start = pageIdx * pageSize;
        return { 
            content: filtered.slice(start, start + pageSize), 
            page: pageIdx, 
            size: pageSize, 
            totalCount: filtered.length, 
            totalPages: Math.ceil(filtered.length / pageSize) 
        } as Page<Paciente>;
    }
  };

  const { data, isLoading } = useQuery({
    queryKey: ['pacientes', page, debouncedSearch],
    queryFn: () => fetchPatients(page, debouncedSearch),
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Pacientes</h1>
           <p className="text-slate-500">Gerencie os registros clínicos e históricos.</p>
        </div>
        <Link to="/pacientes/novo">
          <Button leftIcon={<Plus size={18} />}>Novo Paciente</Button>
        </Link>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-96 relative">
             <Input 
                placeholder="Buscar por nome ou CPF..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                icon={<Search size={18} />}
                className="!py-2"
             />
          </div>
          <Button variant="outline" size="sm" leftIcon={<Filter size={16} />}>Filtros</Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-12"><Spinner size="lg" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Paciente</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contato</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Cadastro</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {data?.content.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Avatar name={p.nome} size="md" />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900">
                             <Link to={`/pacientes/${p.id}`} className="hover:text-primary-600 transition-colors">{p.nome}</Link>
                          </div>
                          <div className="text-sm text-slate-500">{p.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900">{p.telefone}</div>
                        <div className="text-sm text-slate-500">CPF: {p.cpf}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge color={p.status ? 'green' : 'gray'}>{p.status ? 'Ativo' : 'Inativo'}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                       {p.dataCriacao ? new Date(p.dataCriacao).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                          <Link to={`/pacientes/editar/${p.id}`}>
                              <Button variant="ghost" size="sm" className="!p-2"><Edit2 size={16} /></Button>
                          </Link>
                          <Link to={`/pacientes/${p.id}`}>
                              <Button variant="secondary" size="sm" className="!p-2"><FileText size={16} /></Button>
                          </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data?.content.length === 0 && (
                <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-4">
                        <Search size={24} className="text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">Nenhum paciente encontrado</h3>
                    <p className="text-slate-500">Tente buscar por outro termo.</p>
                </div>
            )}
          </div>
        )}

        <div className="px-6 py-4 flex items-center justify-between border-t border-slate-100 bg-slate-50/30">
             <Button 
                variant="outline" 
                size="sm"
                disabled={page === 0} 
                onClick={() => setPage(p => Math.max(0, p - 1))}
             >
                Anterior
             </Button>
             <span className="text-sm text-slate-500">
                Página <span className="font-medium text-slate-900">{(data?.page || 0) + 1}</span> de <span className="font-medium text-slate-900">{data?.totalPages || 1}</span>
             </span>
             <Button 
                variant="outline" 
                size="sm"
                disabled={page >= (data?.totalPages || 1) - 1} 
                onClick={() => setPage(p => p + 1)}
             >
                Próximo
             </Button>
        </div>
      </Card>
    </div>
  );
};