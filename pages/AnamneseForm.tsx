import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Input, Select, TextArea } from '../components/UI';
import { FileText, Save, ArrowLeft, Stethoscope, Users, Clock, Pill, CheckCircle2, Briefcase } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';

export const AnamneseForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'motivo' | 'desenvolvimento' | 'habitos' | 'antecedentes' | 'academico'>('motivo');

    const [formData, setFormData] = useState<any>({});
    const [lastSaved, setLastSaved] = useState<Date | null>(null);
    const saveTimeout = useRef<NodeJS.Timeout>();

    useEffect(() => {
        const savedDraft = localStorage.getItem(`anamnese_draft_${id}`);
        if (savedDraft) {
            try {
                const parsed = JSON.parse(savedDraft);
                setFormData(parsed.data);
                if (parsed.timestamp) {
                    setLastSaved(new Date(parsed.timestamp));
                }
            } catch (e) {
                console.error('Failed to load draft', e);
            }
        }
    }, [id]);

    const handleChange = (field: string, value: any) => {
        const newData = { ...formData, [field]: value };
        setFormData(newData);
        
        // Auto-save logic
        if (saveTimeout.current) clearTimeout(saveTimeout.current);
        saveTimeout.current = setTimeout(() => {
            const now = new Date();
            localStorage.setItem(`anamnese_draft_${id}`, JSON.stringify({
                data: newData,
                timestamp: now.toISOString()
            }));
            setLastSaved(now);
        }, 1000);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock save
        localStorage.removeItem(`anamnese_draft_${id}`);
        navigate(`/pacientes/${id}`);
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center gap-4">
                <Link to={`/pacientes/${id}`} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 text-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <FileText className="text-primary-600 dark:text-primary-400" />
                        Anamnese Clínica
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Preenchimento detalhado do histórico do paciente #00{id}.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-2">
                    <button 
                        onClick={() => setActiveTab('motivo')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'motivo' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Stethoscope size={18} />
                        Motivo & Histórico
                    </button>
                    <button 
                        onClick={() => setActiveTab('desenvolvimento')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'desenvolvimento' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Clock size={18} />
                        Desenvolvimento
                    </button>
                    <button 
                        onClick={() => setActiveTab('habitos')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'habitos' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Pill size={18} />
                        Hábitos & Rotina
                    </button>
                    <button 
                        onClick={() => setActiveTab('antecedentes')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'antecedentes' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Users size={18} />
                        Antecedentes Familiares
                    </button>
                    <button 
                        onClick={() => setActiveTab('academico')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${activeTab === 'academico' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700'}`}
                    >
                        <Briefcase size={18} />
                        Escolar & Profissional
                    </button>
                </div>

                <div className="lg:col-span-3">
                    <form onSubmit={handleSave}>
                        <Card className="p-6">
                            {activeTab === 'motivo' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Motivo & Histórico</h3>
                                    <div className="space-y-4">
                                        <TextArea 
                                            label="Queixa Principal / Encaminhamento" 
                                            placeholder="Qual o motivo da busca por atendimento?" 
                                            rows={3} 
                                            value={formData.encaminhamento || ''}
                                            onChange={e => handleChange('encaminhamento', e.target.value)}
                                        />
                                        <TextArea 
                                            label="Histórico do Acompanhamento" 
                                            placeholder="O paciente já fez terapia antes? Houve internações?" 
                                            rows={4} 
                                            value={formData.historicoAcompanhamento || ''}
                                            onChange={e => handleChange('historicoAcompanhamento', e.target.value)}
                                        />
                                        <TextArea label="Psicodinâmica Familiar" placeholder="Como é a relação com a família?" rows={4} />
                                        <TextArea label="Observações Gerais (Aspecto físico, postura, fala)" placeholder="Anotações sobre a primeira impressão clínica..." rows={3} />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'desenvolvimento' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Desenvolvimento</h3>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input label="Mora com quem?" placeholder="Ex: Pais, cônjuge, sozinho" />
                                            <Input label="Ordem de nascimento" placeholder="Ex: Filho mais velho, caçula" />
                                            <Input label="Número de irmãos" type="number" defaultValue="0" />
                                            <Input label="Número de filhos" type="number" defaultValue="0" />
                                        </div>
                                        <TextArea label="Gravidez e Parto" placeholder="Detalhes relevantes sobre a gestação..." rows={2} />
                                        <TextArea label="Memórias da Infância" placeholder="Eventos marcantes na infância..." rows={3} />
                                        <TextArea label="Adolescência" placeholder="Eventos marcantes na adolescência..." rows={3} />
                                        <TextArea label="Fase Adulta / Momento Atual" placeholder="Contexto atual do paciente..." rows={3} />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'habitos' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Hábitos & Uso de Substâncias</h3>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Select label="Paciente é tabagista?" options={[{label: 'Não', value: 'false'}, {label: 'Sim', value: 'true'}]} />
                                            <Select label="Paciente é etilista?" options={[{label: 'Não', value: 'false'}, {label: 'Sim', value: 'true'}]} />
                                            <Select label="Uso de Medicações Psiquiátricas?" options={[{label: 'Não', value: 'false'}, {label: 'Sim', value: 'true'}]} />
                                        </div>
                                        <TextArea label="Quais medicamentos em uso?" placeholder="Liste as medicações, dosagens e quem receitou..." rows={2} />
                                        <TextArea label="Rotina de Sono e Alimentação" placeholder="Como avalia a qualidade do sono e apetite?" rows={3} />
                                        <TextArea label="Outras substâncias (Lícitas/Ilícitas)" placeholder="Se houver uso..." rows={2} />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'antecedentes' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Antecedentes Familiares</h3>
                                    <div className="space-y-4">
                                        <Select 
                                            label="Histórico de doenças na família" 
                                            options={[
                                                {label: 'Nenhum', value: ''},
                                                {label: 'Transtorno Mental', value: 'TRANSTORNO_MENTAL'},
                                                {label: 'Suicídio', value: 'SUICIDIO'},
                                                {label: 'Alcoolismo/Dependência Química', value: 'ALCOOLISMO'},
                                                {label: 'Outros', value: 'OUTROS'}
                                            ]} 
                                        />
                                        <TextArea label="Descrição Detalhada do Histórico Familiar" placeholder="Descreva os casos observados, parentesco, etc." rows={6} />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'academico' && (
                                <div className="space-y-6 animate-fadeIn">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">Vida Escolar & Profissional</h3>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input label="Escolaridade" placeholder="Ex: Ensino Superior Incompleto" />
                                            <Input label="Profissão / Ocupação atual" placeholder="Ex: Engenheiro de Software" />
                                        </div>
                                        <TextArea label="Histórico Escolar" placeholder="Como era o desempenho, adaptação e relacionamento na escola? Houve repetências?" rows={3} />
                                        <TextArea label="Histórico Profissional" placeholder="Quantos empregos já teve? Como é a estabilidade profissional? Sente satisfação?" rows={4} />
                                        <TextArea label="Relacionamento interpessoal" placeholder="Como se relaciona no ambiente de estudos/trabalho com colegas e chefia?" rows={3} />
                                    </div>
                                </div>
                            )}

                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <span className="text-sm flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                                    {lastSaved ? (
                                        <>
                                            <CheckCircle2 size={16} className="text-emerald-500" />
                                            Rascunho salvo localmente às {lastSaved.toLocaleTimeString()}
                                        </>
                                    ) : (
                                        'Alterações não salvas'
                                    )}
                                </span>
                                <Button type="submit" leftIcon={<Save size={18} />}>Salvar Anamnese</Button>
                            </div>
                        </Card>
                    </form>
                </div>
            </div>
        </div>
    );
};
