import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { MOCK_PATIENTS } from '../services/mocks';
import { Page, Paciente } from '../types';
import { Button, Input, Card, Spinner, Badge, Avatar, Select } from '../components/UI';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, FileText, Edit2, ChevronUp, ChevronDown } from 'lucide-react';

export const PatientList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState<string>('nome');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [showFilters, setShowFilters] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when filters change
  React.useEffect(() => {
    setPage(0);
  }, [debouncedSearch, sortBy, sortDir, statusFilter]);

  const fetchPatients = async (
    pageIdx: number, 
    searchTerm: string, 
    sortCol: string, 
    sortDirection: string, 
    status: string
  ) => {
    const params = new URLSearchParams();
    params.append('page', pageIdx.toString());
    params.append('size', '10');
    
    if (searchTerm) {
      params.append('filterFields', 'nome,cpf');
      params.append('filterValues', `${searchTerm},${searchTerm}`);
    }
    
    params.append('sort', `${sortCol},${sortDirection}`);
    
    if (status !== 'ALL') {
      params.append('status', status === 'ACTIVE' ? 'true' : 'false');
    }
    
    try {
        const { data } = await api.get<Page<Paciente>>(`/pacientes?${params.toString()}`);
        return data;
    } catch (e) {
        // Return Mock Data with advanced filtering and sorting
        let filtered = MOCK_PATIENTS.filter(p => {
            const term = searchTerm.toLowerCase();
            return p.nome.toLowerCase().includes(term) || p.cpf.includes(term) || p.email.toLowerCase().includes(term);
        });

        if (status !== 'ALL') {
            const isActive = status === 'ACTIVE';
            filtered = filtered.filter(p => p.status === isActive);
        }

        filtered = filtered.sort((a, b) => {
             const valA = (a as any)[sortCol] ?? '';
             const valB = (b as any)[sortCol] ?? '';
             
             if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
             if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
             return 0;
        });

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
    queryKey: ['pacientes', page, debouncedSearch, sortBy, sortDir, statusFilter],
    queryFn: () => fetchPatients(page, debouncedSearch, sortBy, sortDir, statusFilter),
  });

  const handleSort = (column: string) => {
     if (sortBy === column) {
         setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
     } else {
         setSortBy(column);
         setSortDir('asc');
     }
  };

  const renderSortIcon = (column: string) => {
      if (sortBy !== column) return null;
      return sortDir === 'asc' ? <ChevronUp size={14} className="ml-1 inline" /> : <ChevronDown size={14} className="ml-1 inline" />;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Pacientes</h1>
           <p className="text-slate-500 dark:text-slate-400">Gerencie os registros clínicos e históricos.</p>
        </div>
        <Link to="/pacientes/novo">
          <Button leftIcon={<Plus size={18} />}>Novo Paciente</Button>
        </Link>
      </div>

      <Card className="!p-0 overflow-hidden bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-96 relative">
             <Input 
                placeholder="Buscar por nome, email ou CPF..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                icon={<Search size={18} />}
                className="!py-2"
             />
          </div>
          <Button 
            variant={showFilters ? "secondary" : "outline"}
            size="sm" 
            leftIcon={<Filter size={16} />}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filtros Avançados
          </Button>
        </div>

        {showFilters && (
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
             <Select 
                label="Ordenar por"
                options={[
                  { label: 'Nome', value: 'nome' },
                  { label: 'Data de Cadastro', value: 'dataCriacao' },
                  { label: 'Status do Paciente', value: 'status' }
                ]}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
             />
             <Select 
                label="Ordem"
                options={[
                  { label: 'Crescente', value: 'asc' },
                  { label: 'Decrescente', value: 'desc' }
                ]}
                value={sortDir}
                onChange={e => setSortDir(e.target.value as 'asc' | 'desc')}
             />
             <Select 
                label="Status"
                options={[
                  { label: 'Todos', value: 'ALL' },
                  { label: 'Apenas Ativos', value: 'ACTIVE' },
                  { label: 'Apenas Inativos', value: 'INACTIVE' }
                ]}
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
             />
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center p-12"><Spinner size="lg" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    onClick={() => handleSort('nome')}
                  >
                    Paciente {renderSortIcon('nome')}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    onClick={() => handleSort('email')}
                  >
                    E-mail {renderSortIcon('email')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">CPF</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Telefone</th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    onClick={() => handleSort('status')}
                  >
                    Status {renderSortIcon('status')}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    onClick={() => handleSort('dataCriacao')}
                  >
                    Data Cadastro {renderSortIcon('dataCriacao')}
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
                {data?.content.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Avatar name={p.nome} size="md" />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                             <Link to={`/pacientes/${p.id}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">{p.nome}</Link>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                      {p.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                      {p.cpf}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-slate-100">
                      {p.telefone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge color={p.status ? 'green' : 'gray'}>{p.status ? 'Ativo' : 'Inativo'}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                       {p.dataCriacao ? new Date(p.dataCriacao).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                          <Link to={`/pacientes/editar/${p.id}`}>
                              <Button variant="ghost" size="sm" className="!p-2"><Edit2 size={16} /></Button>
                          </Link>
                          <Link to={`/pacientes/${p.id}`}>
                              <Button variant="secondary" size="sm" className="flex items-center gap-1">
                                <FileText size={16} /> <span className="hidden md:inline">Detalhes</span>
                              </Button>
                          </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data?.content.length === 0 && (
                <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                        <Search size={24} className="text-slate-400 dark:text-slate-500" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Nenhum paciente encontrado</h3>
                    <p className="text-slate-500 dark:text-slate-400">Tente buscar por outro termo ou alterar os filtros.</p>
                </div>
            )}
          </div>
        )}

        <div className="px-6 py-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/30">
             <Button 
                variant="outline" 
                size="sm"
                disabled={page === 0} 
                onClick={() => setPage(p => Math.max(0, p - 1))}
             >
                Anterior
             </Button>
             <span className="text-sm text-slate-500 dark:text-slate-400">
                Página <span className="font-medium text-slate-900 dark:text-slate-100">{(data?.page || 0) + 1}</span> de <span className="font-medium text-slate-900 dark:text-slate-100">{data?.totalPages || 1}</span>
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
