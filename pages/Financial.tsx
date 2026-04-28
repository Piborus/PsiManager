import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { Page, Carteira } from '../types';
import { Card, Spinner, Badge, Button } from '../components/UI';
import { format } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, TrendingDown } from 'lucide-react';

const chartData = [
  { name: 'Jan', faturamento: 12400 },
  { name: 'Fev', faturamento: 15600 },
  { name: 'Mar', faturamento: 9800 },
  { name: 'Abr', faturamento: 18200 },
  { name: 'Mai', faturamento: 14500 },
  { name: 'Jun', faturamento: 22100 },
];

export const Financial: React.FC = () => {
    const [page, setPage] = useState(0);

    const { data, isLoading } = useQuery({
        queryKey: ['financeiro-global', page],
        queryFn: async () => {
            // Fetch global wallet transactions
            const res = await api.get<Page<Carteira>>(`/carteira?page=${page}&size=20&sort=data,desc`);
            return res.data;
        }
    });

    // Mock KPI data (in a real app, this would come from a dashboard/stats endpoint)
    const kpiStats = {
        totalEntrada: 45231.89,
        totalSaida: 12450.00,
        balanco: 32781.89,
        growthEntrada: 12.5,
        growthSaida: -2.4
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Carteira</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white dark:bg-slate-900 border-l-4 border-emerald-500 relative overflow-hidden">
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Receita Total</p>
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">R$ {kpiStats.totalEntrada.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                                    <TrendingUp size={12} className="mr-1" />
                                    +{kpiStats.growthEntrada}%
                                </span>
                                <span className="text-xs text-slate-400">vs. mês anterior</span>
                            </div>
                        </div>
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                            <ArrowUpRight size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-l-4 border-red-500 relative overflow-hidden">
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Despesas Totais</p>
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">R$ {kpiStats.totalSaida.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                                    <TrendingDown size={12} className="mr-1" />
                                    {kpiStats.growthSaida}%
                                </span>
                                <span className="text-xs text-slate-400">vs. mês anterior</span>
                            </div>
                        </div>
                        <div className="p-3 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg">
                            <ArrowDownRight size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-l-4 border-blue-500 relative overflow-hidden">
                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Balanço Líquido</p>
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">R$ {kpiStats.balanco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Saldo atual disponível</span>
                            </div>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
                            <Wallet size={24} />
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                    <Card title="Faturamento por Mês">
                        <div className="h-80 w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `R$ ${value/1000}k`} />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                        cursor={{fill: '#f1f5f9'}}
                                        formatter={(value: number) => [`R$ ${value}`, 'Faturamento']}
                                    />
                                    <Bar dataKey="faturamento" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>

            <Card>
                {isLoading ? <Spinner size="lg" className="m-auto block" /> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-800">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase">Data</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase">Descrição</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase">Paciente</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase">Tipo</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-slate-400 uppercase">Valor</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-800">
                            {data?.content.map((c) => (
                                <tr key={c.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-slate-400">
                                        {c.data ? format(new Date(c.data), 'dd/MM/yyyy') : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-slate-100">{c.descricao}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">{c.pacienteId}</td> 
                                    {/* In a real scenario, we would map patientId to a Name via a lookup or if the API returns it */}
                                    <td className="px-6 py-4">
                                        <Badge color={c.tipoMovimento === 'ENTRADA' ? 'green' : 'red'}>{c.tipoMovimento}</Badge>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-gray-700 dark:text-slate-300">
                                        R$ {c.valor.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                )}
                 <div className="mt-4 flex justify-between items-center">
                    <Button 
                        variant="ghost" 
                        disabled={page === 0} 
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                    >
                        Anterior
                    </Button>
                    <span className="text-sm text-gray-500 dark:text-slate-400">
                        Página {(data?.page || 0) + 1}
                    </span>
                    <Button 
                        variant="ghost" 
                        disabled={data?.content.length === 0} // Simple check
                        onClick={() => setPage(p => p + 1)}
                    >
                        Próximo
                    </Button>
                </div>
            </Card>
        </div>
    );
};