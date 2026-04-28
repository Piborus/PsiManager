import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { api } from '../services/api';
import { MOCK_PATIENTS, MOCK_PRONTUARIOS, MOCK_CARTEIRA, MOCK_ANAMNESE } from '../services/mocks';
import { Paciente, Prontuario, Carteira, Anamnese, Filiacao, TipoMovimento, TipoDePagamento, TipoAnamnese, TipoAntecedenteFamiliar } from '../types';
import { Button, Card, Spinner, Input, Select, TextArea, Badge, Modal, Checkbox } from '../components/UI';
import { format } from 'date-fns';
import { FileText, User, Fingerprint, Calendar, Building, Briefcase, GraduationCap, MapPin, Mail, Phone, Activity, Users, CreditCard, Stethoscope, Clock, Pill } from 'lucide-react';

// --- Tab Components ---

const ProntuarioTab: React.FC<{ pacienteId: number }> = ({ pacienteId }) => {
    const queryClient = useQueryClient();
    const [novoTexto, setNovoTexto] = useState('');
    
    const { data, isLoading } = useQuery({
        queryKey: ['prontuarios', pacienteId],
        queryFn: async () => {
             try {
                const res = await api.get<{content: Prontuario[]}>(`/prontuario-do-paciente?filterFields=pacienteId&filterValues=${pacienteId}&sort=data,desc`);
                return res.data.content;
             } catch { 
                return MOCK_PRONTUARIOS.filter(p => p.pacienteId === pacienteId) as unknown as Prontuario[]; 
             }
        }
    });

    const mutation = useMutation({
        mutationFn: (texto: string) => api.post('/prontuario-do-paciente', { texto, pacienteId }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['prontuarios', pacienteId] });
            setNovoTexto('');
        },
        onError: () => {
             alert("Simulação: Prontuário salvo.");
             setNovoTexto('');
        }
    });

    return (
        <div className="space-y-6">
            <Card title="Nova Evolução">
                <TextArea 
                    rows={4}
                    value={novoTexto}
                    onChange={(e) => setNovoTexto(e.target.value)}
                    placeholder="Descreva a evolução do paciente..."
                />
                <div className="mt-2 flex justify-end">
                    <Button onClick={() => mutation.mutate(novoTexto)} isLoading={mutation.isPending} disabled={!novoTexto}>
                        Salvar Evolução
                    </Button>
                </div>
            </Card>

            <div className="space-y-4">
                {isLoading ? <Spinner /> : data?.map(p => (
                    <div key={p.id} className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow border-l-4 border-primary-500 dark:border-primary-400">
                        <div className="flex justify-between text-sm text-gray-500 dark:text-slate-400 mb-2">
                           <span>{p.data ? format(new Date(p.data), 'dd/MM/yyyy HH:mm') : 'Data não informada'}</span>
                           <span>Por: {p.criadoPor}</span>
                        </div>
                        <p className="text-gray-800 dark:text-slate-200 whitespace-pre-wrap">{p.texto}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const FinanceiroTab: React.FC<{ pacienteId: number }> = ({ pacienteId }) => {
    const queryClient = useQueryClient();
    const [isModalOpen, setModalOpen] = useState(false);
    const { register, handleSubmit, reset } = useForm<Carteira>();

    const { data: carteira } = useQuery({
        queryKey: ['carteira', pacienteId],
        queryFn: async () => {
             try {
                 const res = await api.get<{content: Carteira[]}>(`/carteira?filterFields=pacienteId&filterValues=${pacienteId}&sort=data,desc`);
                 return res.data.content;
             } catch { 
                 return MOCK_CARTEIRA.filter(c => c.pacienteId === pacienteId) as unknown as Carteira[];
             }
        }
    });

    const mutation = useMutation({
        mutationFn: (data: Carteira) => api.post('/carteira', { ...data, pacienteId }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['carteira', pacienteId] });
            setModalOpen(false);
            reset();
        },
        onError: () => { alert("Simulação: Transação salva."); setModalOpen(false); }
    });

    const saldo = carteira?.reduce((acc, curr) => {
        return curr.tipoMovimento === 'ENTRADA' ? acc + curr.valor : acc - curr.valor;
    }, 0) || 0;

    return (
        <div className="space-y-6">
            <div className="flex gap-4">
                <Card className="flex-1 bg-gray-50 border-primary-500 border-t-4">
                    <div className="text-gray-500 text-sm font-medium uppercase">Saldo Atual</div>
                    <div className={`text-2xl font-bold ${saldo >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        R$ {saldo.toFixed(2)}
                    </div>
                </Card>
                <div className="flex items-center">
                    <Button onClick={() => setModalOpen(true)}>Nova Transação</Button>
                </div>
            </div>
            
            <Card title="Histórico Financeiro">
                <table className="min-w-full">
                    <thead>
                        <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                            <th className="px-4 py-2">Data</th>
                            <th className="px-4 py-2">Descrição</th>
                            <th className="px-4 py-2">Tipo</th>
                            <th className="px-4 py-2 text-right">Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {carteira?.map(c => (
                            <tr key={c.id} className="border-t border-gray-100">
                                <td className="px-4 py-2">{c.data ? format(new Date(c.data), 'dd/MM/yyyy') : '-'}</td>
                                <td className="px-4 py-2">{c.descricao}</td>
                                <td className="px-4 py-2">
                                    <Badge color={c.tipoMovimento === 'ENTRADA' ? 'green' : 'red'}>{c.tipoMovimento}</Badge>
                                </td>
                                <td className="px-4 py-2 text-right font-medium">R$ {c.valor.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Nova Transação">
                <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
                    <Input label="Descrição" {...register('descricao', { required: true })} />
                    <Input label="Valor" type="number" step="0.01" {...register('valor', { required: true, valueAsNumber: true })} />
                    <Select label="Tipo Movimento" {...register('tipoMovimento')} options={Object.values(TipoMovimento).map(v => ({ label: v, value: v }))} />
                    <Select label="Forma Pagamento" {...register('tipoDePagamento')} options={Object.values(TipoDePagamento).map(v => ({ label: v, value: v }))} />
                    <Button type="submit" className="w-full" isLoading={mutation.isPending}>Salvar</Button>
                </form>
            </Modal>
        </div>
    );
};

const FiliacaoTab: React.FC<{ pacienteId: number }> = ({ pacienteId }) => {
    const queryClient = useQueryClient();
    const [isModalOpen, setModalOpen] = useState(false);
    const { register, handleSubmit, reset } = useForm<Filiacao>();

    const { data: filiacoes } = useQuery({
        queryKey: ['filiacoes', pacienteId],
        queryFn: async () => {
             try {
                 const res = await api.get<{content: Filiacao[]}>(`/filiacoes/paciente/${pacienteId}`);
                 return Array.isArray(res.data) ? res.data : (res.data as any).content || [];
             } catch { 
                 const p = MOCK_PATIENTS.find(p => p.id === pacienteId);
                 return p?.filiacoes || [];
             }
        }
    });

    const mutation = useMutation({
        mutationFn: (data: Filiacao) => api.put(`/pacientes/${pacienteId}`, { filiacoes: [...(filiacoes || []), data] }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['filiacoes', pacienteId] });
            setModalOpen(false);
            reset();
        },
        onError: () => { alert("Simulação: Responsável adicionado."); setModalOpen(false); }
    });
    
    return (
        <div className="space-y-6">
            {filiacoes && filiacoes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filiacoes.map(f => (
                        <div key={f.id} className="relative p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-semibold shadow-sm">
                                        {f.nome.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">{f.nome}</h3>
                                        <span className="inline-flex items-center px-2 py-0.5 mt-1 rounded text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                            {f.grauDeParentesco}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                                        <Phone size={14} />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">{f.telefone || 'Não informado'}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                                        <Mail size={14} />
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium truncate">{f.email || 'Não informado'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    <button 
                        onClick={() => setModalOpen(true)}
                        className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 text-slate-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/10 dark:hover:border-primary-800 transition-colors w-full h-full min-h-[200px]"
                    >
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                            <User size={24} />
                        </div>
                        <span className="font-medium">Adicionar Responsável</span>
                    </button>
                </div>
            ) : (
                <div className="text-center p-12 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                    <User className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">Nenhum responsável</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
                        O paciente ainda não possui nenhum responsável financeiro ou familiar cadastrado.
                    </p>
                    <Button onClick={() => setModalOpen(true)} className="mx-auto">+ Adicionar Responsável</Button>
                </div>
            )}
            
             <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Novo Responsável">
                <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
                    <div className="space-y-4 pt-2">
                        <Input label="Nome Completo" placeholder="Ex: Maria Rita da Silva" {...register('nome')} />
                        <Input label="Grau de Parentesco" placeholder="Ex: Mãe, Pai, Cônjuge" {...register('grauDeParentesco')} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Telefone" placeholder="(00) 00000-0000" {...register('telefone')} />
                            <Input label="E-mail" type="email" placeholder="email@exemplo.com" {...register('email')} />
                        </div>
                        <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 mt-6">
                            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" isLoading={mutation.isPending}>Salvar Responsável</Button>
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

const AnamneseTab: React.FC<{ pacienteId: number }> = ({ pacienteId }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, reset } = useForm<Anamnese>();
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState<'motivo' | 'desenvolvimento' | 'habitos' | 'antecedentes' | 'academico'>('motivo');

    const { data: anamnese, isLoading } = useQuery({
        queryKey: ['anamnese', pacienteId],
        queryFn: async () => {
             try {
                const res = await api.get<Anamnese>(`/anamnese/paciente/${pacienteId}`);
                return res.data;
             } catch { 
                return (MOCK_ANAMNESE as any)[pacienteId] || null;
             }
        }
    });

    React.useEffect(() => {
        if (anamnese) reset(anamnese);
    }, [anamnese, reset]);

    const mutation = useMutation({
        mutationFn: (data: Anamnese) => {
            if (anamnese?.id) return api.put(`/anamnese/${anamnese.id}`, { ...data, pacienteId });
            return api.post('/anamnese', { ...data, pacienteId });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['anamnese', pacienteId] });
            setIsEditing(false);
        },
        onError: () => { alert("Simulação: Anamnese salva."); setIsEditing(false); }
    });

    if (isLoading) return <Spinner />;

    if (!anamnese && !isEditing) {
        return (
            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/20 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                <FileText size={48} className="mx-auto text-slate-400 dark:text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">Nenhuma anamnese</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Este paciente ainda não possui uma anamnese preenchida.</p>
                <Button onClick={() => setIsEditing(true)}>Iniciar Anamnese</Button>
            </div>
        );
    }

    const readOnly = !isEditing;

    return (
        <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-6">
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                     <FileText className="text-primary-600 dark:text-primary-400" />
                     Ficha de Anamnese
                 </h3>
                 {!isEditing ? (
                     <Button type="button" onClick={() => setIsEditing(true)}>Editar Anamnese</Button>
                 ) : (
                     <div className="space-x-2">
                        <Button type="button" variant="ghost" onClick={() => { setIsEditing(false); if(anamnese) reset(anamnese); }}>Cancelar</Button>
                        <Button type="submit" isLoading={mutation.isPending}>Salvar</Button>
                     </div>
                 )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                 <div className="lg:col-span-1 space-y-2">
                    <button 
                        type="button"
                        onClick={() => setActiveTab('motivo')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'motivo' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Stethoscope size={18} />
                        Motivo & Histórico
                    </button>
                    <button 
                        type="button"
                        onClick={() => setActiveTab('desenvolvimento')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'desenvolvimento' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Clock size={18} />
                        Desenvolvimento
                    </button>
                    <button 
                        type="button"
                        onClick={() => setActiveTab('habitos')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'habitos' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Pill size={18} />
                        Hábitos & Rotina
                    </button>
                    <button 
                        type="button"
                        onClick={() => setActiveTab('antecedentes')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'antecedentes' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Users size={18} />
                        Antecedentes Familiares
                    </button>
                    <button 
                        type="button"
                        onClick={() => setActiveTab('academico')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'academico' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Briefcase size={18} />
                        Escolar & Profissional
                    </button>
                 </div>

                 <div className="lg:col-span-3">
                     <Card className="p-6">
                         {activeTab === 'motivo' && (
                             <div className="space-y-6 animate-fadeIn">
                                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Motivo & Histórico</h3>
                                 <div className="space-y-4">
                                     <TextArea disabled={readOnly} label="Queixa Principal / Encaminhamento" {...register('encaminhamento')} rows={3} />
                                     <TextArea disabled={readOnly} label="Histórico do Acompanhamento" {...register('historicoAcompanhamento')} rows={4} />
                                     <TextArea disabled={readOnly} label="Psicodinâmica Familiar" {...register('psicodinamicaFamiliar')} rows={4} />
                                     <TextArea disabled={readOnly} label="Observações Gerais (Aspecto físico, postura, fala)" {...register('observacao')} rows={3} />
                                 </div>
                             </div>
                         )}

                         {activeTab === 'desenvolvimento' && (
                             <div className="space-y-6 animate-fadeIn">
                                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Desenvolvimento</h3>
                                 <div className="space-y-4">
                                     <TextArea disabled={readOnly} label="Gravidez e Parto" {...register('desenvolvimento.gravidezParto')} rows={2} />
                                     <TextArea disabled={readOnly} label="Memórias da Infância" {...register('desenvolvimento.memoriasInfancia')} rows={3} />
                                     <TextArea disabled={readOnly} label="Adolescência" {...register('desenvolvimento.memoriasAdolescencia')} rows={3} />
                                     <TextArea disabled={readOnly} label="Fase Adulta / Momento Atual" {...register('desenvolvimento.faseAdulta')} rows={3} />
                                 </div>
                             </div>
                         )}

                         {activeTab === 'habitos' && (
                             <div className="space-y-6 animate-fadeIn">
                                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Hábitos & Rotina</h3>
                                 <div className="space-y-4">
                                     <div className="flex gap-6">
                                        <Checkbox disabled={readOnly} label="Fumante" {...register('desenvolvimento.fumante')} />
                                        <Checkbox disabled={readOnly} label="Etilista" {...register('desenvolvimento.etilista')} />
                                        <Checkbox disabled={readOnly} label="Uso de Medicamento" {...register('desenvolvimento.usoMedicamento')} />
                                     </div>
                                     <TextArea disabled={readOnly} label="Rotina Atual" {...register('desenvolvimento.rotina')} rows={4} />
                                 </div>
                             </div>
                         )}

                         {activeTab === 'antecedentes' && (
                             <div className="space-y-6 animate-fadeIn">
                                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Antecedentes Familiares</h3>
                                 <div className="space-y-4">
                                     <TextArea disabled={readOnly} label="Descrição Detalhada do Histórico Familiar" {...register('antecedenteFamiliar.descricao')} rows={6} />
                                 </div>
                             </div>
                         )}

                         {activeTab === 'academico' && (  
                            <div className="space-y-6 animate-fadeIn">
                                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Vida Escolar & Profissional</h3>
                                 <div className="text-slate-500 dark:text-slate-400 italic">
                                     Campos adicionais podem ser registrados nas observações gerais ou no prontuário.
                                 </div>
                            </div>
                         )}
                     </Card>
                 </div>
            </div>
        </form>
    );
};

// --- Main Page ---

export const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'info' | 'prontuario' | 'anamnese' | 'financeiro' | 'filiacao'>('info');

  const { data: paciente, isLoading } = useQuery({
    queryKey: ['paciente', id],
    queryFn: async () => {
        try {
            const { data } = await api.get<Paciente>(`/pacientes/${id}`);
            return data;
        } catch { 
            return MOCK_PATIENTS.find(p => p.id === Number(id)) || null;
        }
    }
  });

  if (isLoading) return <div className="flex justify-center p-12"><Spinner size="lg"/></div>;
  if (!paciente) return <div>Paciente não encontrado</div>;

  const tabs = [
      { id: 'info', label: 'Dados Cadastrais' },
      { id: 'prontuario', label: 'Prontuário' },
      { id: 'anamnese', label: 'Anamnese' },
      { id: 'financeiro', label: 'Financeiro' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 shadow rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
         <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">{paciente.nome}</h1>
            <p className="text-gray-500 dark:text-slate-400">{paciente.email} • {paciente.telefone}</p>
            <div className="mt-2 space-x-2">
                <Badge color={paciente.status ? 'green' : 'gray'}>{paciente.status ? 'Ativo' : 'Inativo'}</Badge>
                <span className="text-sm text-gray-400 dark:text-slate-500">Desde: {paciente.dataCriacao ? new Date(paciente.dataCriacao).toLocaleDateString() : '-'}</span>
            </div>
         </div>
         <Button onClick={() => window.location.href = `#/pacientes/editar/${id}`} variant="secondary">Editar Dados</Button>
      </div>

      <div className="border-b border-gray-200 dark:border-slate-800">
        <nav className="-mb-px flex space-x-8 overflow-x-auto min-w-0">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id 
                        ? 'border-primary-500 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-700'
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'info' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Seção Principal: Informações Pessoais */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <User size={20} className="text-primary-600 dark:text-primary-400" />
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Informações Pessoais</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Calendar size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Nascimento / Idade</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{paciente.dataNascimento}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{paciente.idade} anos</p>
                        </div>
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <User size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Sexo Biológico</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100 capitalize">{paciente.sexo?.toLowerCase() || 'Não inf.'}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Users size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Estado Civil</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100 capitalize">{paciente.estadoCivil?.replace(/_/g, ' ').toLowerCase() || 'Não inf.'}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Briefcase size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Profissão</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{paciente.profissao || 'Não inf.'}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <GraduationCap size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Escolaridade</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100 capitalize">{paciente.escolaridade?.replace(/_/g, ' ').toLowerCase() || 'Não inf.'}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Fingerprint size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">CPF</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{paciente.cpf || 'Não inf.'}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <CreditCard size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">RG</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{paciente.rg || 'Não inf.'}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Contato e Endereço */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <MapPin size={20} className="text-primary-600 dark:text-primary-400" />
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Contato e Endereço</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Phone size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Telefone</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{paciente.telefone || 'Não inf.'}</p>
                        </div>
                    </div>
                    
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0">
                            <Mail size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0 w-full">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Email</p>
                            <p className="font-semibold text-slate-900 dark:text-slate-100 break-all" title={paciente.email}>{paciente.email || 'Não inf.'}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
                        <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-primary-600 dark:text-primary-400 shrink-0 self-start md:self-auto">
                            <MapPin size={20} strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Endereço Residencial</p>
                            {paciente.endereco?.logradouro ? (
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                                            {paciente.endereco.logradouro}, {paciente.endereco.numero}
                                            {paciente.endereco.complemento && <span className="font-normal text-slate-500 dark:text-slate-400"> - {paciente.endereco.complemento}</span>}
                                        </p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{paciente.endereco.bairro}, {paciente.endereco.cidade} - {paciente.endereco.estado}</p>
                                    </div>
                                    <div className="shrink-0">
                                        <span className="text-[11px] font-mono font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 tracking-wide">
                                            CEP: {paciente.endereco.cep || 'Não inf.'}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <p className="font-semibold text-slate-900 dark:text-slate-100">Endereço não informado.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Responsáveis */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <Users size={20} className="text-primary-600 dark:text-primary-400" />
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Responsáveis Familiares</h2>
                </div>
                <FiliacaoTab pacienteId={Number(id)} />
            </section>
          </div>
        )}
        {activeTab === 'prontuario' && <ProntuarioTab pacienteId={Number(id)} />}
        {activeTab === 'financeiro' && <FinanceiroTab pacienteId={Number(id)} />}
        {activeTab === 'anamnese' && <AnamneseTab pacienteId={Number(id)} />}
      </div>
    </div>
  );
};