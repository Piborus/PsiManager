import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { api } from '../services/api';
import { MOCK_PATIENTS, MOCK_PRONTUARIOS, MOCK_CARTEIRA, MOCK_ANAMNESE } from '../services/mocks';
import { Paciente, Prontuario, Carteira, Anamnese, Filiacao, TipoMovimento, TipoDePagamento, TipoAnamnese, TipoAntecedenteFamiliar } from '../types';
import { Button, Card, Spinner, Input, Select, TextArea, Badge, Modal, Checkbox } from '../components/UI';
import { format } from 'date-fns';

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
                    <div key={p.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-primary-500">
                        <div className="flex justify-between text-sm text-gray-500 mb-2">
                           <span>{p.data ? format(new Date(p.data), 'dd/MM/yyyy HH:mm') : 'Data não informada'}</span>
                           <span>Por: {p.criadoPor}</span>
                        </div>
                        <p className="text-gray-800 whitespace-pre-wrap">{p.texto}</p>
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
            <div className="flex justify-end">
                <Button onClick={() => setModalOpen(true)}>+ Adicionar Responsável</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filiacoes?.map(f => (
                    <Card key={f.id} className="border border-gray-200">
                        <div className="font-bold">{f.nome}</div>
                        <div className="text-sm text-gray-500">{f.grauDeParentesco}</div>
                        <div className="mt-2 text-sm">
                            <p>Tel: {f.telefone}</p>
                            <p>Email: {f.email}</p>
                        </div>
                    </Card>
                ))}
            </div>
             <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Novo Responsável">
                <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
                    <Input label="Nome" {...register('nome')} />
                    <Input label="Grau Parentesco" {...register('grauDeParentesco')} />
                    <Input label="Telefone" {...register('telefone')} />
                    <Input label="Email" {...register('email')} />
                    <Button type="submit" className="w-full">Salvar</Button>
                </form>
            </Modal>
        </div>
    );
};

const AnamneseTab: React.FC<{ pacienteId: number }> = ({ pacienteId }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, reset, watch, setValue } = useForm<Anamnese>();
    const [isEditing, setIsEditing] = useState(false);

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
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-500 mb-4">Nenhuma anamnese encontrada para este paciente.</p>
                <Button onClick={() => setIsEditing(true)}>Iniciar Anamnese</Button>
            </div>
        );
    }

    const readOnly = !isEditing;

    return (
        <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-6">
            <div className="flex justify-between items-center">
                 <h3 className="text-lg font-medium text-gray-900">Ficha de Anamnese</h3>
                 {!isEditing ? (
                     <Button type="button" onClick={() => setIsEditing(true)}>Editar</Button>
                 ) : (
                     <div className="space-x-2">
                        <Button type="button" variant="ghost" onClick={() => { setIsEditing(false); if(anamnese) reset(anamnese); }}>Cancelar</Button>
                        <Button type="submit" isLoading={mutation.isPending}>Salvar</Button>
                     </div>
                 )}
            </div>

            <Card title="Geral">
                <div className="grid grid-cols-1 gap-4">
                    <Select disabled={readOnly} label="Tipo" {...register('tipoAnamnese')} options={Object.values(TipoAnamnese).map(v => ({label: v, value: v}))} />
                    <TextArea disabled={readOnly} label="Queixa Principal / Encaminhamento" {...register('encaminhamento')} />
                    <TextArea disabled={readOnly} label="Histórico Acompanhamento" {...register('historicoAcompanhamento')} />
                    <TextArea disabled={readOnly} label="Observações" {...register('observacao')} />
                </div>
            </Card>

            <Card title="Dinâmica Familiar e Antecedentes">
                 <div className="space-y-4">
                    <TextArea disabled={readOnly} label="Psicodinâmica Familiar" {...register('psicodinamicaFamiliar')} />
                    <TextArea disabled={readOnly} label="Antecedentes (Descrição)" {...register('antecedenteFamiliar.descricao')} />
                    {/* Multi-select for antecedents types would be better here, simplified for demo */}
                    {!readOnly && <p className="text-xs text-gray-500">Nota: Seleção múltipla de antecedentes disponível em versão completa.</p>}
                 </div>
            </Card>

            <Card title="Desenvolvimento">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextArea disabled={readOnly} label="Gravidez e Parto" {...register('desenvolvimento.gravidezParto')} />
                    <TextArea disabled={readOnly} label="Infância" {...register('desenvolvimento.memoriasInfancia')} />
                    <TextArea disabled={readOnly} label="Adolescência" {...register('desenvolvimento.memoriasAdolescencia')} />
                    <TextArea disabled={readOnly} label="Fase Adulta" {...register('desenvolvimento.faseAdulta')} />
                    <div className="col-span-2">
                        <TextArea disabled={readOnly} label="Rotina Atual" {...register('desenvolvimento.rotina')} />
                    </div>
                    <Checkbox disabled={readOnly} label="Fumante" {...register('desenvolvimento.fumante')} />
                    <Checkbox disabled={readOnly} label="Etilista" {...register('desenvolvimento.etilista')} />
                    <Checkbox disabled={readOnly} label="Uso de Medicamento" {...register('desenvolvimento.usoMedicamento')} />
                 </div>
            </Card>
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
      { id: 'filiacao', label: 'Responsáveis' },
      { id: 'financeiro', label: 'Financeiro' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6 flex justify-between items-start">
         <div>
            <h1 className="text-3xl font-bold text-gray-900">{paciente.nome}</h1>
            <p className="text-gray-500">{paciente.email} • {paciente.telefone}</p>
            <div className="mt-2 space-x-2">
                <Badge color={paciente.status ? 'green' : 'gray'}>{paciente.status ? 'Ativo' : 'Inativo'}</Badge>
                <span className="text-sm text-gray-400">Desde: {paciente.dataCriacao ? new Date(paciente.dataCriacao).toLocaleDateString() : '-'}</span>
            </div>
         </div>
         <Button onClick={() => window.location.href = `#/pacientes/editar/${id}`} variant="secondary">Editar Dados</Button>
      </div>

      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id 
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'info' && (
            <div className="space-y-6">
                <Card title="Informações Pessoais">
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                        <div><dt className="text-sm font-medium text-gray-500">Idade</dt><dd className="mt-1 text-sm text-gray-900">{paciente.idade} anos ({paciente.dataNascimento})</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">Sexo</dt><dd className="mt-1 text-sm text-gray-900">{paciente.sexo}</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">CPF</dt><dd className="mt-1 text-sm text-gray-900">{paciente.cpf}</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">RG</dt><dd className="mt-1 text-sm text-gray-900">{paciente.rg}</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">Estado Civil</dt><dd className="mt-1 text-sm text-gray-900">{paciente.estadoCivil}</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">Profissão</dt><dd className="mt-1 text-sm text-gray-900">{paciente.profissao}</dd></div>
                        <div><dt className="text-sm font-medium text-gray-500">Escolaridade</dt><dd className="mt-1 text-sm text-gray-900">{paciente.escolaridade}</dd></div>
                    </dl>
                </Card>
                <Card title="Endereço">
                    <p className="text-sm text-gray-900">
                        {paciente.endereco.logradouro}, {paciente.endereco.numero} {paciente.endereco.complemento}<br/>
                        {paciente.endereco.bairro} - {paciente.endereco.cidade}/{paciente.endereco.estado}<br/>
                        CEP: {paciente.endereco.cep}
                    </p>
                </Card>
            </div>
        )}
        {activeTab === 'prontuario' && <ProntuarioTab pacienteId={Number(id)} />}
        {activeTab === 'financeiro' && <FinanceiroTab pacienteId={Number(id)} />}
        {activeTab === 'anamnese' && <AnamneseTab pacienteId={Number(id)} />}
        {activeTab === 'filiacao' && <FiliacaoTab pacienteId={Number(id)} />}
      </div>
    </div>
  );
};